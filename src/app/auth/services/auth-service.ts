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

  private USERS_KEY = 'auth_users'
  private PASSWORDS_KEY = 'auth_passwords'

  private readonly DEFAULT_USERS: User[] = [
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

  private readonly DEFAULT_PASSWORDS: Record<string, string> = {
    "usuario": "123456",
    "administrador": "admin123",
    "invitado": "123"
  }

  private users = signal<User[]>([...this.DEFAULT_USERS])
  private passwords = signal<Record<string, string>>({ ...this.DEFAULT_PASSWORDS })

  constructor() {
    this.loadFromStorage()
  }

  private loadFromStorage = (): void => {
    const savedUsers = localStorage.getItem(this.USERS_KEY)
    const savedPasswords = localStorage.getItem(this.PASSWORDS_KEY)

    if (savedUsers && savedPasswords) {
      try {
        this.users.set(JSON.parse(savedUsers))
        this.passwords.set(JSON.parse(savedPasswords))
      } catch {
        this.users.set([...this.DEFAULT_USERS])
        this.passwords.set({ ...this.DEFAULT_PASSWORDS })
      }
    }
  }

  private saveToStorage = (): void => {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(this.users()))
    localStorage.setItem(this.PASSWORDS_KEY, JSON.stringify(this.passwords()))
  }

  login = ({ username, password }: AuthLoginRequest): AuthResponse => {
    const user = this.users().find((u) => u.username === username)

    if (!user) {
      return {
        message: "No existe esa cuenta",
        success: false,
      }
    }

    const validPassword = this.passwords()[username]
    if (password !== validPassword) {
      return {
        message: "Credenciales incorrectos",
        success: false,
      }
    }

    this.userSignal.set(user)
    localStorage.setItem("user", JSON.stringify(user))

    return {
      message: "Usuario iniciado",
      success: true,
      user: user
    }
  }

  register = ({ password, username, email }: AuthRegisterRequest): AuthResponse => {
    const userExist = this.users().find((u) => u.username === username)
    if (userExist) {
      return {
        message: "Nombre de usuario ya en uso",
        success: false
      }
    }

    const userEmailExist = this.users().find((u) => u.email === email)
    if (userEmailExist) {
      return {
        message: "Correo ya en uso",
        success: false
      }
    }

    const maxId = Math.max(...this.users().map(u => u.id), 0)
    const newUser: User = {
      id: maxId + 1,
      username,
      email,
      roles: ["user"]
    }

    this.users.update(users => [...users, newUser])
    this.passwords.update(p => ({ ...p, [username]: password }))
    this.saveToStorage()

    this.userSignal.set(newUser)
    localStorage.setItem("user", JSON.stringify(newUser))

    return {
      message: "Usuario registrado",
      success: true,
      user: newUser
    }
  }

  logout = (): void => {
    this.userSignal.set(null)
    localStorage.removeItem("user")
    this.router.navigate(["/login"])
  }

  checkAuth = (): AuthResponse => {
    const saved = localStorage.getItem("user")
    if (saved) {
      try {
        const parse = JSON.parse(saved) as User
        const userExists = this.users().find(u => u.id === parse.id)
        if (userExists) {
          this.userSignal.set(userExists)
          return {
            message: "Sesión de usuario recuperada",
            success: true,
            user: userExists
          }
        }
      } catch (error) {
        console.error("Error en cargar el usuario", error);
      }
      localStorage.removeItem("user")
    }
    return {
      message: "Sesión caducada",
      success: false
    }
  }

  hasRole = (role: string): boolean => {
    return this.userRoles().includes(role)
  }

  hasAnyRole = (roles: string[]): boolean => {
    return roles.some((role) => this.userRoles().includes(role))
  }

  getCurrentUser = (): User | null => {
    return this.currentUser()
  }
}
