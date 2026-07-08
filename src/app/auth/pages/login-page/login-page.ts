import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-page.html',
})
export default class LoginPage {
  private authService = inject(AuthService)
  private router = inject(Router)
  private fb = inject(FormBuilder)
  
  errorMessage: string | undefined

  private getErrorMessage = (message: string | undefined): string | undefined =>{
    return message
  }

  loginModel = this.fb.group({
    username: "",
    password: "",
  })


  onLoginSubmit = (): void =>{
    if(this.loginModel.invalid) return

    const login = this.loginModel.value
    const isLoginValid = this.authService.login({username: login.username!, password: login.password!})
    if(!isLoginValid.success){
      this.errorMessage = this.getErrorMessage(isLoginValid.message)
      return
    }
    this.router.navigate(["/note"])
  }
}
