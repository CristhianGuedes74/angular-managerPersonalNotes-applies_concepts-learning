import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../../auth/services/auth-service';
import { RouterLink } from "@angular/router";
import { NoteService } from '../../services/note-service';

@Component({
  selector: 'app-note-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './note-page.html',
  styleUrl: './note-page.css',
})
export class NotePage {
  private noteService = inject(NoteService)
  private authService = inject(AuthService)

  notes = this.noteService.userNotes

  onLogout = (): void => {
    this.authService.logout()
  }
}
