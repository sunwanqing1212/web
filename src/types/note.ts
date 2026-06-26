import type { User } from './user'

export interface Note {
  id: string
  content: string
  likes: number
  isFavorite: boolean
  createdAt: number
  authorId: string
  authorName: string
}

export function createNote(content: string, user: User): Note {
  return {
    id: crypto.randomUUID(),
    content: content.trim(),
    likes: 0,
    isFavorite: false,
    createdAt: Date.now(),
    authorId: user.id,
    authorName: user.username
  }
}
