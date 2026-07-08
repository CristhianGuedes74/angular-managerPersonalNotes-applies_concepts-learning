import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NoteService } from '../../../services/note-service';
import { Note } from '../../../../interfaces/note.interface';
import { handlerErrorMessage } from '../../../../utils/errors.message';

@Component({
  selector: 'app-note-edit-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './note-edit-form-page.html',
})
export default class NoteEditFormPage implements OnInit {
  private route = inject(ActivatedRoute)
  private router = inject(Router)
  private noteService = inject(NoteService)
  private fb = inject(FormBuilder)

  note: Note | undefined
  noteId: number = 0

  noteForm = this.fb.group({
    title: ["", [Validators.required, Validators.minLength(1), Validators.maxLength(100)]],
    description: ["", [Validators.maxLength(500)]],
  })

  getErrorMessage = (controlName: string) => handlerErrorMessage(this.noteForm, controlName)

  ngOnInit (): void {
    this.noteId = Number(this.route.snapshot.paramMap.get('id'))
    this.note = this.noteService.getNoteById(this.noteId)

    if (this.note) {
      this.noteForm.patchValue({
        title: this.note.title,
        description: this.note.description || ""
      })
      return
    }
    this.router.navigate(["/note"])
  }

  onSubmit = (): void => {
    if (this.noteForm.invalid || !this.note) return

    const form = this.noteForm.value
    const success = this.noteService.updateNote(this.note.id, {
      title: form.title!,
      description: form.description || ""
    })

    if (success) {
      this.router.navigate(['/note', this.note.id])
    }
  }
}
