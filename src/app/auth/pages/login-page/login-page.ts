import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css',
})
export default class LoginPage {
  private authService = inject(AuthService)
  private router = inject(Router)
  private fb = inject(FormBuilder)

  loginModel = this.fb.group({
    username: ["", []],
    password: ["", []],
  })

  onLoginSubmit = (): void =>{
    if(this.loginModel.invalid) return

    const login = this.loginModel.value
    console.log("Iniciando sesión...");
    const isLoginValid = this.authService.login({username: login.username!, password: login.password!})
    if(isLoginValid){
      console.log(`Sesión iniciada, usuario: ${login.username}.`);
      this.router.navigate(["/note"])
    }
  }
}
