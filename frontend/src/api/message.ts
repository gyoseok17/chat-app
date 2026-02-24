import api from './axios'
import type { Message } from '../types'

export const getMessages = (roomId: number, page = 0, size = 50) =>
  api.get<Message[]>(`/rooms/${roomId}/messages`, { params: { page, size } }).then((r) => r.data)

export const searchUsers = (q: string) =>
  api.get('/users/search', { params: { q } }).then((r) => r.data)
