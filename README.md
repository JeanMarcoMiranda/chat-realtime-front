# Chat Realtime Frontend

This repository contains the frontend application for the Chat Realtime project, a modern, responsive Single Page Application (SPA) built with **Vue 3**, **TypeScript**, and **Vite**. It interfaces with the backend via WebSocket to provide a seamless messaging experience.

## Technologies & Libraries

The application leverages a modern frontend stack to ensure performance, type safety, and maintainability:

- **[Vue 3](https://vuejs.org/)**: The core progressive JavaScript framework, utilizing the Composition API and `<script setup>` syntax.
- **[TypeScript](https://www.typescriptlang.org/)**: Provides static typing to enhance code quality and developer productivity.
- **[Vite](https://vitejs.dev/)**: Next-generation frontend tooling for blistering fast development and builds.
- **[Pinia](https://pinia.vuejs.org/)**: The intuitive, type-safe store for state management in Vue.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[Socket.io Client](https://socket.io/)**: For real-time, bidirectional communication with the backend server.
- **[Lucide Vue](https://lucide.dev/)**: A clean and consistent icon library.

## Project Architecture

The project is structured to separate concerns between global state, business logic, and UI components.

```
src/
├── assets/             # Static assets and global styles (main.css)
├── components/         # Reusable UI components (ChatInput, ChatMessage, LoginForm)
├── composables/        # Encapsulated logic (useSocket)
├── stores/             # Global state definitions (Pinia)
├── types/              # TypeScript interfaces and types
├── App.vue             # Root component and layout wiring
└── main.ts             # Application entry point
```

### State Management (Pinia)
The application uses a centralized store (`useChatStore`) to manage:
- **Current User**: The session of the logged-in user.
- **Users List**: Real-time list of connected participants.
- **Messages**: Array of chat messages with history.
- **Connection Status**: Tracking the WebSocket connection state.

### Realtime Communication
WebSocket logic is encapsulated within the `useSocket` composable. This abstraction handles:
- Establishing the connection to the backend.
- Listening for events (`message_history`, `new_message`, `users_updated`).
- Emitting user actions (`join`, `send_message`).

## Features

- **Real-time Messaging**: Instant delivery of messages using WebSockets.
- **Live User Tracking**: Visibility of currently online users.
- **Responsive Design**: A fluid interface that adapts to desktop and mobile viewports.
- **Auto-Scroll**: Intelligent scrolling behavior when new messages arrive.
- **Gradient UI**: A modern aesthetic using CSS gradients and backdrop blurs.

## Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
2. **Navigate to the project directory**
   ```bash
   cd chat-realtime-front
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```

### Running the Application

To start the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Building for Production

To create a production-ready build:

```bash
npm run build
```

This command type-checks the code and compiles assets into the `dist` directory.

## License

This project is licensed under the MIT License.
