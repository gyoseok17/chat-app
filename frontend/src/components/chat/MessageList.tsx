import { useEffect, useRef } from 'react'
import { getMessages } from '../../api/message'
import { useAppStore } from '../../store/useAppStore'
import MessageBubble from './MessageBubble'

export default function MessageList() {
  const { activeRoomId, messages, setMessages } = useAppStore()
  const bottomRef = useRef<HTMLDivElement>(null)
  const currentMessages = activeRoomId ? (messages[activeRoomId] ?? []) : []

  useEffect(() => {
    if (!activeRoomId) return
    getMessages(activeRoomId)
      .then((msgs) => setMessages(activeRoomId, [...msgs].reverse()))
      .catch(console.error)
  }, [activeRoomId, setMessages])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [currentMessages.length])

  if (!activeRoomId) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        <p>채팅방을 선택해주세요</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
      {currentMessages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
