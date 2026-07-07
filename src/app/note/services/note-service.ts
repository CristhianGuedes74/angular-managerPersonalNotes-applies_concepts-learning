import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Note, NoteDTO } from '../../interfaces/note.interface';
import { AuthService } from '../../auth/services/auth-service';

@Injectable({
  providedIn: 'root',
})
export class NoteService {
  //!
  private notesSignals = signal<Note[]>([])
  private authService = inject(AuthService)
  readonly userNotes = computed((): Note[] =>{
    const user = this.authService.currentUser()
    const notes = this.notesSignals()
    if(!user) return []

    return notes.filter((note) => note.userId === user.id)
  })

  private loadNotes = (): void =>{
    const user = this.authService.getCurrentUser()

    if(!user){
      this.notesSignals.set([])
      return
    }

    const storageKey = `storage_${user.id}`
    const saved = localStorage.getItem(storageKey)

    if(!saved) return

    try {
      const notes = JSON.parse(saved) as Note[]
      this.notesSignals.set(notes)
    } catch (error) {
      console.error("Error al cargar las notas.");
      this.notesSignals.set([])
    }
  }

  removeNote = (id: number): void =>{
    this.notesSignals.update(
      (notes) => notes.filter((note) => note.id !== id)
    )
  }

  addNote = (note: NoteDTO): void =>{
    const user = this.authService.getCurrentUser()
    const newNote: Note = {
      id: this.notesSignals().length + 1,
      title: note.title,
      description: note.description || "",
      createdAt: new Date(),
      userId: user?.id!
    }

    this.notesSignals.update(
      (notes) => [... notes, newNote]
    )
  }
}
