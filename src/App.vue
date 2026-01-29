<script setup lang="ts">
import { nextTick, watch, ref } from 'vue';
import { useChatStore } from './stores/chat.store';
import { useSocket } from './composables/useSocket';
import LoginForm from './components/LoginForm.vue';
import ChatMessage from './components/ChatMessage.vue';
import ChatInput from './components/ChatInput.vue';
import { ScrollArea } from '@/components/ui/scroll-area';

const store = useChatStore();
const { connect, sendMessage } = useSocket();
const scrollAreaRef = ref<InstanceType<typeof ScrollArea> | null>(null);

const handleLogin = (nickname: string) => {
  connect(nickname);
};

const scrollToBottom = () => {
  // Find the viewport inside the ScrollArea component
  const viewport = scrollAreaRef.value?.$el?.querySelector('[data-slot="scroll-area-viewport"]');
  if (viewport) {
    viewport.scrollTop = viewport.scrollHeight;
  }
}

watch(() => store.messages.length, async () => {
  await nextTick();
  scrollToBottom();
});
</script>

<template>
  <div class="min-h-screen bg-background text-foreground flex flex-col font-sans">
    <LoginForm v-if="!store.isConnected" @login="handleLogin" />

    <div v-else class="flex flex-col h-screen overflow-hidden">
      <header
        class="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div class="container flex h-14 items-center justify-between px-4">
          <div class="flex items-center gap-2">
            <div class="h-6 w-6 rounded-full bg-primary animate-pulse" v-if="store.isConnected"></div>
            <h1 class="font-bold text-lg tracking-tight">Realtime Chat</h1>
          </div>
          <div class="flex items-center gap-2 text-sm text-muted-foreground">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            {{ store.users.length }} online
          </div>
        </div>
      </header>

      <main class="flex-1 flex flex-col overflow-hidden relative">
        <ScrollArea class="flex-1 w-full p-4" ref="scrollAreaRef">
          <div class="max-w-3xl mx-auto flex flex-col gap-4 pb-4">
            <div v-if="store.messages.length === 0"
              class="flex flex-col items-center justify-center h-[50vh] text-muted-foreground opacity-50">
              <p>No messages yet. Start the conversation!</p>
            </div>

            <ChatMessage v-for="msg in store.messages" :key="msg.id" :message="msg"
              :is-own-message="msg.userId === store.currentUser?.id" />
          </div>
        </ScrollArea>

        <div class="p-4 border-t bg-background">
          <div class="max-w-3xl mx-auto">
            <ChatInput @send="sendMessage" />
          </div>
        </div>
      </main>
    </div>
  </div>
</template>