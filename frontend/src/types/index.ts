export interface User {
  id: number;
  username: string;
  email: string;
}

export interface ChatRoom {
  id: number;
  name: string | null;
  type: 'DIRECT' | 'GROUP';
  members: User[];
  createdAt: string;
}

export interface Message {
  id: number;
  roomId: number;
  sender: User;
  content: string;
  sentAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
