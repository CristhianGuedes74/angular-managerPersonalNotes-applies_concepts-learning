import { Component, inject } from '@angular/core';
import { AuthService } from '../../../auth/services/auth-service';

@Component({
  selector: 'app-user-profile-page',
  imports: [],
  templateUrl: './user-profile-page.html',
})
export default class UserProfilePage {
  private authService = inject(AuthService)
  user = this.authService.getCurrentUser
}
