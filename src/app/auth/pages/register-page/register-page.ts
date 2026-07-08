import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { handlerErrorMessage } from '../../../utils/errors.message';

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register-page.html',
})
export default class RegisterPage {
  private authService = inject(AuthService)
  private router = inject(Router)
  private fb = inject(FormBuilder)

  errorMessage: string | undefined

  private getError = (message: string | undefined): string | undefined =>{
    return message
  }
  
  registerModel = this.fb.group({
    username: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(45)]],
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(6), Validators.maxLength(35)]],
  })

  getErrorMessage = (controlName: string) => handlerErrorMessage(this.registerModel, controlName)

  onRegisterSubmit = (): void =>{
    if(this.registerModel.invalid) return
    
    const register = this.registerModel.value
    const isRegisterValid = this.authService.register({
      username: register.username!, email: register.email!, password: register.password!})
    
    if(!isRegisterValid.success){
      this.errorMessage = this.getError(isRegisterValid.message)
      return
    }
    this.router.navigate(["/note"])
  }
}
