export interface User {
    id: string;
    nickname: string;
    socketId: string;
    connectedAt: Date;
}

export interface Message {
    id: string;
    userId: string;
    nickname: string;
    content: string;
    timestamp: Date;
}

export interface ChatState {
    currentUser: User | null;
    users: User[];
    messages: Message[];
    isConnected: boolean;
    error: string | null;
}