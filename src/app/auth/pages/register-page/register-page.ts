import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register-page.html',
  styleUrl: './register-page.css',
})
export default class RegisterPage {
  private authService = inject(AuthService)
  private router = inject(Router)
  private fb = inject(FormBuilder)
  
  registerModel = this.fb.group({
    username: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(45)]],
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(6), Validators.maxLength(35)]],
  })

  onRegisterSubmit = (): void =>{
    if(this.registerModel.invalid) return
    
    const register = this.registerModel.value
    console.log("Registrando sesión...");
    const isRegisterValid = this.authService.register({
      username: register.username!, email: register.email!, password: register.password!})
    
    if(isRegisterValid.success){
      console.log(`Sesión iniciada, usuario: ${register.username} y correo: ${register.email}.`);
      this.router.navigate(["/note"])
    }
  }
}
