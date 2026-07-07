import { Component, inject } from '@angular/core';
import { AuthService } from '../../../auth/services/auth-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-note-page',
  imports: [RouterLink],
  templateUrl: './note-page.html',
  styleUrl: './note-page.css',
})
export class NotePage {
  private authService = inject(AuthService)
  
  onLogout = (): void =>{
    this.authService.logout()
  }
}
