import api from './axios'
import type { ChatRoom } from '../types'

export const getRooms = () =>
  api.get<ChatRoom[]>('/rooms').then((r) => r.data)

export const createRoom = (data: {
  name?: string
  type: 'DIRECT' | 'GROUP'
  memberIds: number[]
}) => api.post<ChatRoom>('/rooms', data).then((r) => r.data)

export const addMember = (roomId: number, userId: number) =>
  api.post(`/rooms/${roomId}/members`, { userId })
