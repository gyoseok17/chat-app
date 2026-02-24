import { useWebSocket } from '../hooks/useWebSocket'
import Header from '../components/common/Header'
import RoomList from '../components/chat/RoomList'
import MessageList from '../components/chat/MessageList'
import MessageInput from '../components/chat/MessageInput'
import { useAppStore } from '../store/useAppStore'

export default function ChatPage() {
  const { sendMessage } = useWebSocket()
  const activeRoomId = useAppStore((s) => s.activeRoomId)
  const rooms = useAppStore((s) => s.rooms)
  const currentUser = useAppStore((s) => s.currentUser)

  const activeRoom = rooms.find((r) => r.id === activeRoomId)
  const getRoomTitle = () => {
    if (!activeRoom) return ''
    if (activeRoom.type === 'GROUP') return activeRoom.name ?? '그룹 채팅'
    const other = activeRoom.members.find((m) => m.id !== currentUser?.id)
    return other?.username ?? ''
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* 좌측 사이드바 */}
      <aside className="w-72 bg-white border-r flex flex-col">
        <Header />
        <RoomList />
      </aside>

      {/* 우측 채팅 영역 */}
      <main className="flex-1 flex flex-col min-w-0">
        {activeRoomId ? (
          <>
            {/* 채팅방 헤더 */}
            <div className="px-4 py-3 border-b bg-white shadow-sm">
              <h2 className="font-semibold text-gray-900">{getRoomTitle()}</h2>
              {activeRoom?.type === 'GROUP' && (
                <p className="text-xs text-gray-400">{activeRoom.members.length}명 참여</p>
              )}
            </div>
            <MessageList />
            <MessageInput onSend={sendMessage} />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <p className="text-5xl mb-3">💬</p>
              <p className="text-lg font-medium">채팅방을 선택하세요</p>
              <p className="text-sm">왼쪽에서 채팅방을 선택하거나 새로 만드세요</p>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
