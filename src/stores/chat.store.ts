import { defineStore } from "pinia";
import type { ChatState, Message, User } from "../types/chat.types";

export const useChatStore = defineStore('chat', {
    state: (): ChatState => ({
        currentUser: null,
        users: [],
        messages: [],
        isConnected: false,
        error: null,
    }),

    actions: {
        setCurrentUser(user: User | null) {
            this.currentUser = user
        },
        setUsers(users: User[]) {
            this.users = users
        },
        setMessages(messages: Message[]) {
            this.messages = messages
        },
        addMessage(message: Message) {
            this.messages.push(message)
        },
        addUser(user: User) {
            if (!this.users.find(u => u.id === user.id)) {
                this.users.push(user)
            }
        },
        removeUser(socketId: string) {
            this.users = this.users.filter(u => u.socketId !== socketId)
        },
        setConnected(status: boolean) {
            this.isConnected = status;
        },
        setError(error: string | null) {
            this.error = error;
        }
    }
})