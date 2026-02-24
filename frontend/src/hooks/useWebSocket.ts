import { useEffect, useRef, useCallback } from 'react'
import { Client } from '@stomp/stompjs'
import SockJS from 'sockjs-client'
import { useAppStore } from '../store/useAppStore'

export function useWebSocket() {
  const clientRef = useRef<Client | null>(null)
  const subscriptionRef = useRef<{ unsubscribe: () => void } | null>(null)
  const token = useAppStore((s) => s.token)
  const activeRoomId = useAppStore((s) => s.activeRoomId)
  const appendMessage = useAppStore((s) => s.appendMessage)

  useEffect(() => {
    if (!token) return

    const client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
      connectHeaders: { Authorization: `Bearer ${token}` },
      reconnectDelay: 5000,
      onConnect: () => {
        console.log('WebSocket connected')
      },
      onDisconnect: () => console.log('WebSocket disconnected'),
      onStompError: (frame) => console.error('STOMP error', frame),
    })

    client.activate()
    clientRef.current = client

    return () => {
      subscriptionRef.current?.unsubscribe()
      client.deactivate()
    }
  }, [token])

  // 방 변경 시 구독 전환
  useEffect(() => {
    const client = clientRef.current
    if (!client || !activeRoomId) return

    const subscribe = () => {
      subscriptionRef.current?.unsubscribe()
      subscriptionRef.current = client.subscribe(`/topic/chat/${activeRoomId}`, (frame) => {
        const message = JSON.parse(frame.body)
        appendMessage(activeRoomId, message)
      })
    }

    if (client.connected) {
      subscribe()
    } else {
      const originalOnConnect = client.onConnect
      client.onConnect = (frame) => {
        originalOnConnect?.(frame)
        subscribe()
      }
    }

    return () => {
      subscriptionRef.current?.unsubscribe()
      subscriptionRef.current = null
    }
  }, [activeRoomId, appendMessage])

  const sendMessage = useCallback((roomId: number, content: string) => {
    clientRef.current?.publish({
      destination: `/app/chat/${roomId}`,
      body: JSON.stringify({ content }),
    })
  }, [])

  return { sendMessage }
}
