import { Component, inject } from '@angular/core';
import { AuthService } from '../../../auth/services/auth-service';

@Component({
  selector: 'app-note-admin-page',
  imports: [],
  templateUrl: './note-admin-page.html',
  styleUrl: './note-admin-page.css',
})
export default class NoteAdminPage {
  private authService = inject(AuthService)
  
  onLogout = (): void =>{
    this.authService.logout()
  }
}
