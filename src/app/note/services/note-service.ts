import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Note, NoteDTO } from '../../interfaces/note.interface';
import { AuthService } from '../../auth/services/auth-service';

@Injectable({
  providedIn: 'root',
})
export class NoteService {
  private authService = inject(AuthService)
  private notesSignal = signal<Note[]>([])

  readonly notes = this.notesSignal.asReadonly()

  readonly userNotes = computed((): Note[] => {
    const user = this.authService.currentUser()
    const notes = this.notes()
    if (!user) return []
    return notes.filter((note) => note.userId === user.id)
  })

  constructor() {
    effect(() => {
      const user = this.authService.currentUser()
      if (user) {
        this.loadNotes()
      } else {
        this.notesSignal.set([])
      }
    })
  }

  private getStorageKey(userId: number): string {
    return `notes_user_${userId}`
  }

  private loadNotes = (): void => {
    const user = this.authService.getCurrentUser()
    if (!user) {
      this.notesSignal.set([])
      return
    }

    const storageKey = this.getStorageKey(user.id)
    const saved = localStorage.getItem(storageKey)

    if (!saved) {
      this.notesSignal.set([])
      return
    }

    try {
      const notes = JSON.parse(saved) as Note[]
      this.notesSignal.set(notes)
    } catch (error) {
      console.error("Error al cargar las notas.")
      this.notesSignal.set([])
    }
  }

  private saveNotes = (): void => {
    const user = this.authService.getCurrentUser()
    if (!user) return

    const storageKey = this.getStorageKey(user.id)
    const notes = this.notes()
    localStorage.setItem(storageKey, JSON.stringify(notes))
  }

  removeNote = (id: number): void => {
    this.notesSignal.update(
      (notes) => notes.filter((note) => note.id !== id)
    )
    this.saveNotes()
  }

  addNote = (note: NoteDTO): boolean => {
    const user = this.authService.getCurrentUser()
    if (!user) return false

    const allNotes = this.notes()
    const maxId = allNotes.length > 0 ? Math.max(...allNotes.map(n => n.id)) : 0

    const newNote: Note = {
      id: maxId + 1,
      title: note.title,
      description: note.description || "",
      createdAt: new Date(),
      userId: user.id
    }

    this.notesSignal.update(
      (notes) => [...notes, newNote]
    )
    this.saveNotes()
    return true
  }

  getNoteById = (id: number): Note | undefined => {
    const user = this.authService.getCurrentUser()
    if (!user) return undefined
    const notesByUser = this.notes()
    return notesByUser.find(note => note.id === id && note.userId === user.id)
  }

  updateNote = (id: number, data: NoteDTO): boolean => {
    const user = this.authService.getCurrentUser()
    if (!user) return false

    const notes = this.notes()
    const noteIndex = notes.findIndex(note => note.id === id && note.userId === user.id)
    if (noteIndex === -1) return false

    this.notesSignal.update(notes => {
      const updated = [...notes]
      updated[noteIndex] = {
        ...updated[noteIndex],
        title: data.title,
        description: data.description || ""
      }
      return updated
    })
    this.saveNotes()
    return true
  }
}
