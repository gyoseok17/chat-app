import { useEffect, useState } from 'react'
import { getRooms, createRoom } from '../../api/chatroom'
import { searchUsers } from '../../api/message'
import { useAppStore } from '../../store/useAppStore'
import type { User } from '../../types'

export default function RoomList() {
  const { rooms, activeRoomId, setRooms, setActiveRoom, currentUser } = useAppStore()
  const [showModal, setShowModal] = useState(false)
  const [roomType, setRoomType] = useState<'DIRECT' | 'GROUP'>('DIRECT')
  const [groupName, setGroupName] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<User[]>([])
  const [selectedUsers, setSelectedUsers] = useState<User[]>([])

  useEffect(() => {
    getRooms().then(setRooms).catch(console.error)
  }, [setRooms])

  const handleSearch = async (q: string) => {
    setSearchQuery(q)
    if (q.trim().length < 1) { setSearchResults([]); return }
    const results = await searchUsers(q)
    setSearchResults(results.filter((u: User) => u.id !== currentUser?.id))
  }

  const toggleUser = (user: User) => {
    setSelectedUsers((prev) =>
      prev.find((u) => u.id === user.id) ? prev.filter((u) => u.id !== user.id) : [...prev, user]
    )
  }

  const handleCreate = async () => {
    if (selectedUsers.length === 0) return
    const memberIds = selectedUsers.map((u) => u.id)
    const data = roomType === 'DIRECT'
      ? { type: 'DIRECT' as const, memberIds: [memberIds[0]] }
      : { type: 'GROUP' as const, name: groupName, memberIds }

    const room = await createRoom(data)
    setRooms([...rooms, room])
    setActiveRoom(room.id)
    setShowModal(false)
    setSelectedUsers([])
    setSearchQuery('')
    setGroupName('')
  }

  const getRoomName = (room: typeof rooms[0]) => {
    if (room.type === 'GROUP') return room.name ?? '그룹 채팅'
    const other = room.members.find((m) => m.id !== currentUser?.id)
    return other?.username ?? '알 수 없음'
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b flex items-center justify-between">
        <h2 className="font-semibold text-gray-800">채팅</h2>
        <button
          onClick={() => setShowModal(true)}
          className="text-blue-500 hover:text-blue-700 text-xl font-light"
          title="새 채팅"
        >
          +
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {rooms.map((room) => (
          <button
            key={room.id}
            onClick={() => setActiveRoom(room.id)}
            className={`w-full text-left px-4 py-3 hover:bg-gray-50 border-b ${
              activeRoomId === room.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 font-semibold text-sm">
                {getRoomName(room).charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="font-medium text-gray-900 truncate">{getRoomName(room)}</p>
                <p className="text-xs text-gray-400">
                  {room.type === 'GROUP' ? `${room.members.length}명` : ''}
                </p>
              </div>
            </div>
          </button>
        ))}
        {rooms.length === 0 && (
          <p className="text-gray-400 text-sm text-center mt-8">채팅방이 없습니다.<br />+ 버튼으로 시작하세요.</p>
        )}
      </div>

      {/* 새 채팅 모달 */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h3 className="text-lg font-semibold mb-4">새 채팅</h3>

            <div className="flex gap-2 mb-4">
              {(['DIRECT', 'GROUP'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => { setRoomType(t); setSelectedUsers([]) }}
                  className={`flex-1 py-1.5 rounded-lg text-sm font-medium border ${
                    roomType === t ? 'bg-blue-500 text-white border-blue-500' : 'border-gray-300 text-gray-600'
                  }`}
                >
                  {t === 'DIRECT' ? '1:1 채팅' : '그룹 채팅'}
                </button>
              ))}
            </div>

            {roomType === 'GROUP' && (
              <input
                type="text"
                placeholder="그룹 채팅방 이름"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            )}

            <input
              type="text"
              placeholder="아이디로 검색..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {searchResults.length > 0 && (
              <div className="border border-gray-200 rounded-lg mb-3 max-h-40 overflow-y-auto">
                {searchResults.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => {
                      if (roomType === 'DIRECT') setSelectedUsers([user])
                      else toggleUser(user)
                    }}
                    className={`w-full text-left px-3 py-2 hover:bg-gray-50 text-sm flex items-center gap-2 ${
                      selectedUsers.find((u) => u.id === user.id) ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="w-7 h-7 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 text-xs font-semibold">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    {user.username}
                  </button>
                ))}
              </div>
            )}

            {selectedUsers.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-3">
                {selectedUsers.map((u) => (
                  <span key={u.id} className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
                    {u.username}
                  </span>
                ))}
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => { setShowModal(false); setSelectedUsers([]); setSearchQuery('') }}
                className="flex-1 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
              >
                취소
              </button>
              <button
                onClick={handleCreate}
                disabled={selectedUsers.length === 0}
                className="flex-1 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 disabled:opacity-50"
              >
                시작하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
