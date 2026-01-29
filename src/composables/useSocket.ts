import { io, type Socket } from "socket.io-client";
import { useChatStore } from "../stores/chat.store";
import type { Message, User } from "../types/chat.types";

let socket: Socket | null = null;

export function useSocket() {
    const store = useChatStore();

    const url = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000';

    const connect = (nickname: string) => {
        socket = io(url, {
            transports: ['websocket']
        });

        socket.on('connect', () => {
            store.setConnected(true);
            store.setError(null);

            socket?.emit('join', { nickname }, (user: User) => {
                store.setCurrentUser(user);
            });
        })

        socket.on('disconnect', () => {
            store.setConnected(false);
            store.setCurrentUser(null)
        })

        socket.on('users_updated', (users: User[]) => {
            store.setUsers(users)
        })

        socket.on('message_history', (messages: Message[]) => {
            store.setMessages(messages)
        })

        socket.on('new_message', (message: Message) => {
            console.log(message);
            store.addMessage(message)
        })

        socket.on('user_joined', (user: User) => {
            store.addUser(user)
        })

        socket.on('user_disconnected', (user: User) => {
            store.removeUser(user.socketId)
        })

        socket.on('error', (message: string) => {
            store.setError(message)
        })
    }

    const disconnect = () => {
        if (socket) {
            socket.disconnect();
            socket = null;
        }
    }

    const sendMessage = (content: string) => {
        if (socket && store.isConnected) {
            socket.emit('send_message', { content })
        }
    }

    return {
        connect,
        disconnect,
        sendMessage
    }
}