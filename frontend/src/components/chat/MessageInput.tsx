import { useState, type KeyboardEvent } from 'react'
import { useAppStore } from '../../store/useAppStore'

interface Props {
  onSend: (roomId: number, content: string) => void
}

export default function MessageInput({ onSend }: Props) {
  const activeRoomId = useAppStore((s) => s.activeRoomId)
  const [text, setText] = useState('')

  const handleSend = () => {
    if (!activeRoomId || !text.trim()) return
    onSend(activeRoomId, text.trim())
    setText('')
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!activeRoomId) return null

  return (
    <div className="border-t px-4 py-3 bg-white">
      <div className="flex gap-2 items-end">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="메시지를 입력하세요... (Enter: 전송, Shift+Enter: 줄바꿈)"
          rows={1}
          className="flex-1 border border-gray-300 rounded-xl px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 max-h-32"
          style={{ overflowY: 'auto' }}
        />
        <button
          onClick={handleSend}
          disabled={!text.trim()}
          className="bg-blue-500 text-white rounded-xl px-4 py-2 text-sm hover:bg-blue-600 disabled:opacity-40 flex-shrink-0 h-9"
        >
          전송
        </button>
      </div>
    </div>
  )
}
