import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NoteService } from '../../../services/note-service';

@Component({
  selector: 'app-note-new-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './note-new-form-page.html',
  styleUrl: './note-new-form-page.css',
})
export default class NoteNewFormPage {
  private noteService = inject(NoteService)
  private router = inject(Router)
  private fb = inject(FormBuilder)

  noteForm = this.fb.group({
    title: ["", [Validators.required, Validators.minLength(1), Validators.maxLength(100)]],
    description: ["", [Validators.maxLength(500)]],
  })

  onSubmit = (): void => {
    if (this.noteForm.invalid) return

    const form = this.noteForm.value
    const success = this.noteService.addNote({
      title: form.title!,
      description: form.description || ""
    })

    if (success) {
      this.router.navigate(["/note"])
    }
  }
}
