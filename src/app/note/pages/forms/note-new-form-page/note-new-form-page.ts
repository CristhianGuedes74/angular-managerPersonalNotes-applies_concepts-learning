import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NoteService } from '../../../services/note-service';
import { handlerErrorMessage } from '../../../../utils/errors.message';

@Component({
  selector: 'app-note-new-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './note-new-form-page.html',
})
export default class NoteNewFormPage {
  private noteService = inject(NoteService)
  private router = inject(Router)
  private fb = inject(FormBuilder)

  noteForm = this.fb.group({
    title: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
    description: ["", [Validators.maxLength(500)]],
  })

  getErrorMessage = (controlName: string) => handlerErrorMessage(this.noteForm, controlName)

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
