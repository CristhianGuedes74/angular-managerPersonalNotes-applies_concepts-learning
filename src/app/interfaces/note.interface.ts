export interface Note{
  id: number
  userId: number
  title: string
  description?: string
  // dueDate: Date,
  createdAt: Date
}

export interface NoteDTO{
  title: string
  description?: string
}
