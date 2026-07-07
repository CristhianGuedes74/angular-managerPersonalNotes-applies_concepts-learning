import { computed, inject, Injectable, signal } from '@angular/core';
import { AuthResponse, AuthLoginRequest, User, AuthRegisterRequest } from '../../interfaces/user.interface';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router)
  private userSignal = signal<User | null>(null)
  readonly isAuthenticated = computed(() => this.userSignal() !== null)
  private userRoles = computed(() => this.userSignal()?.roles || [])

  readonly currentUser = this.userSignal.asReadonly()

  private readonly USERS: User[] = [
    {
      id: 999,
      roles: ["user"],
      username: "usuario",
      email: "cUser@outlook.es"
    },
    {
      id: 1000,
      roles: ["user", "admin"],
      username: "administrador",
      email: "cAdmin@outlook.es"
      
    },
    {
      id: 1001,
      roles: ["guest"],
      username: "invitado",
      email: "cGuest@outlook.es"
    },
  ]

  private readonly VALID_PASSWORD: Record<string, string> = {
    "usuario": "123456",
    "administrador": "admin123",
    "invitado": "123"
  }

  login = ({username, password}: AuthLoginRequest): boolean =>{
    const user = this.USERS.find((u) => u.username === username)

    if(!user){
      return false
    }

    const validPassword = this.VALID_PASSWORD[username]
    if(password !== validPassword){
      return false
    }

    this.userSignal.set(user)
    localStorage.setItem("user", JSON.stringify(user))
    
    return true
  }

  register = ({password, username, email}: AuthRegisterRequest): AuthResponse =>{
    const userExist = this.USERS.find((u) => u.username === username)
    if(userExist){
      return {
        message: "Nombre de usuario ya en uso",
        success: false
      }
    }

    const userEmailExist = this.USERS.find((u) => u.email === email)
    if(userEmailExist){
      return {
        message: "Correo ya en uso",
        success: false
      }
    }

    const newUser: User = {
      id: this.USERS.length + 1,
      username,
      email,
      roles: ["user"]
    }

    this.USERS.push(newUser)
    this.VALID_PASSWORD[username] = password

    return {
      message: "Usuario registrado",
      success: true,
      user: newUser
    }
  }

  logout = (): void =>{
    this.userSignal.set(null)
    localStorage.removeItem("user")
    this.router.navigate(["/login"])
  }

  checkAuth = (): boolean =>{
    const saved = localStorage.getItem("user")
    if(saved){
      try {
        const parse = JSON.parse(saved) as User
        this.userSignal.set(parse)
        return true
      } catch (error) {
        console.error("Error en cargar el usuario", error);
        localStorage.removeItem("user")
        return false
      }
    }
    return false
  }

  hasRole = (role: string): boolean =>{
    return this.userRoles().includes(role)
  }

  hasAnyRole = (roles: string[]): boolean =>{
    return roles.some((role) => this.userRoles().includes(role))
  }

  getCurrentUser = (): User | null =>{
    return this.currentUser()
  }
}
