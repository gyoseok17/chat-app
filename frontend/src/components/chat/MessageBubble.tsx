import type { Message } from '../../types'
import { useAppStore } from '../../store/useAppStore'

interface Props {
  message: Message
}

export default function MessageBubble({ message }: Props) {
  const currentUser = useAppStore((s) => s.currentUser)
  const isMine = message.sender.id === currentUser?.id

  const time = new Date(message.sentAt).toLocaleTimeString('ko-KR', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className={`flex items-end gap-2 ${isMine ? 'flex-row-reverse' : 'flex-row'}`}>
      {!isMine && (
        <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 text-xs font-semibold flex-shrink-0">
          {message.sender.username.charAt(0).toUpperCase()}
        </div>
      )}
      <div className={`flex flex-col gap-1 max-w-[70%] ${isMine ? 'items-end' : 'items-start'}`}>
        {!isMine && (
          <span className="text-xs text-gray-500 ml-1">{message.sender.username}</span>
        )}
        <div
          className={`px-3 py-2 rounded-2xl text-sm break-words ${
            isMine
              ? 'bg-blue-500 text-white rounded-br-sm'
              : 'bg-gray-100 text-gray-900 rounded-bl-sm'
          }`}
        >
          {message.content}
        </div>
        <span className="text-xs text-gray-400">{time}</span>
      </div>
    </div>
  )
}
