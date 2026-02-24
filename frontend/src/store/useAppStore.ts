import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, ChatRoom, Message } from '../types'

interface AppStore {
  // Auth
  token: string | null
  currentUser: User | null
  setAuth: (token: string, user: User) => void
  logout: () => void

  // Chat
  rooms: ChatRoom[]
  activeRoomId: number | null
  messages: Record<number, Message[]>
  setRooms: (rooms: ChatRoom[]) => void
  setActiveRoom: (roomId: number) => void
  appendMessage: (roomId: number, message: Message) => void
  setMessages: (roomId: number, messages: Message[]) => void
  prependMessages: (roomId: number, messages: Message[]) => void
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      token: null,
      currentUser: null,
      setAuth: (token, user) => set({ token, currentUser: user }),
      logout: () => set({ token: null, currentUser: null, rooms: [], activeRoomId: null, messages: {} }),

      rooms: [],
      activeRoomId: null,
      messages: {},
      setRooms: (rooms) => set({ rooms }),
      setActiveRoom: (roomId) => set({ activeRoomId: roomId }),
      appendMessage: (roomId, message) =>
        set((state) => ({
          messages: {
            ...state.messages,
            [roomId]: [...(state.messages[roomId] ?? []), message],
          },
        })),
      setMessages: (roomId, messages) =>
        set((state) => ({
          messages: { ...state.messages, [roomId]: messages },
        })),
      prependMessages: (roomId, messages) =>
        set((state) => ({
          messages: {
            ...state.messages,
            [roomId]: [...messages, ...(state.messages[roomId] ?? [])],
          },
        })),
    }),
    {
      name: 'chat-storage',
      partialize: (s) => ({ token: s.token, currentUser: s.currentUser }),
    }
  )
)
