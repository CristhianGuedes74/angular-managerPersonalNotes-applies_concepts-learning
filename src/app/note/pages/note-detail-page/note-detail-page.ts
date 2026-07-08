import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { NoteService } from '../../services/note-service';
import { Note } from '../../../interfaces/note.interface';

@Component({
  selector: 'app-note-detail-page',
  imports: [RouterLink, DatePipe],
  templateUrl: './note-detail-page.html',
})
export default class NoteDetailPage implements OnInit {
  private route = inject(ActivatedRoute)
  private router = inject(Router)
  private noteService = inject(NoteService)

  note: Note | undefined
  noteId: number = 0

  ngOnInit(): void {
    this.noteId = Number(this.route.snapshot.paramMap.get('id'))
    this.note = this.noteService.getNoteById(this.noteId)
    if(!this.note){
      this.router.navigate(["/note"])
    }
  }

  onDelete = (): void => {
    if (this.note) {
      this.noteService.removeNote(this.note.id)
      this.router.navigate(['/note'])
    }
  }
}
