import { io, type Socket } from 'socket.io-client';

let socket: Socket | undefined;
let activeToken: string | null = null;
export function getMessageSocket() {
  const token = localStorage.getItem('roomconnect_token');
  if (!socket || activeToken !== token) {
    socket?.disconnect();
    socket = io(import.meta.env.VITE_API_URL?.replace(/\/api\/?$/, '') ?? 'http://localhost:3000', { auth: { token }, transports: ['websocket'] });
    activeToken = token;
  }
  return socket;
}
