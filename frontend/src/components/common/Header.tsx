import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../../store/useAppStore'

export default function Header() {
  const { currentUser, logout } = useAppStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="px-4 py-3 border-b bg-white flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-semibold">
          {currentUser?.username.charAt(0).toUpperCase()}
        </div>
        <span className="text-sm font-medium text-gray-800">{currentUser?.username}</span>
      </div>
      <button
        onClick={handleLogout}
        className="text-xs text-gray-400 hover:text-gray-600"
      >
        로그아웃
      </button>
    </div>
  )
}
