<script setup lang="ts">
import { nextTick, watch, ref } from 'vue';
import { useChatStore } from './stores/chat.store';
import { useSocket } from './composables/useSocket';
import LoginForm from './components/LoginForm.vue';
import ChatMessage from './components/ChatMessage.vue';
import ChatInput from './components/ChatInput.vue';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const store = useChatStore();
const { connect, sendMessage, disconnect } = useSocket();
const scrollAreaRef = ref<InstanceType<typeof ScrollArea> | null>(null);
const showUsersList = ref(false);

const handleLogin = (nickname: string) => {
  connect(nickname);
};

const handleLogout = () => {
  if (confirm('¿Estás seguro de que quieres salir del chat?')) {
    disconnect();
  }
};

const scrollToBottom = () => {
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
  <div
    class="min-h-screen bg-gradient-to-br from-background via-muted/20 to-accent/5 text-foreground flex flex-col font-sans">
    <LoginForm v-if="!store.isConnected" @login="handleLogin" />

    <div v-else class="flex flex-col h-screen overflow-hidden">
      <header
        class="sticky top-0 z-50 w-full border-b-2 border-primary/10 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 shadow-lg">
        <div class="container flex h-16 items-center justify-between px-4 md:px-6">
          <div class="flex items-center gap-3">
            <div class="relative">
              <div class="absolute inset-0 rounded-full bg-primary/20 blur-md animate-pulse"></div>
              <div
                class="relative h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-primary-foreground" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
            </div>
            <div>
              <h1
                class="font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Realtime Chat
              </h1>
              <p class="text-[10px] text-muted-foreground hidden sm:block">
                Conectado como <span class="font-semibold text-primary">{{ store.currentUser?.nickname }}</span>
              </p>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <button @click="showUsersList = !showUsersList"
              class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 hover:bg-accent/20 border border-accent/30 transition-all duration-200 hover:scale-105">
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <span class="text-sm font-semibold text-accent hidden sm:inline">
                {{ store.users.length }}
              </span>
              <span class="text-xs text-muted-foreground hidden md:inline">online</span>
            </button>

            <Button @click="handleLogout" variant="ghost" size="sm"
              class="text-muted-foreground hover:text-destructive hover:bg-destructive/10">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span class="hidden sm:inline">Salir</span>
            </Button>
          </div>
        </div>

        <transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-2"
          enter-to-class="opacity-100 translate-y-0" leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-2">
          <div v-if="showUsersList" class="border-t border-border bg-card/50 backdrop-blur-sm">
            <div class="container px-4 md:px-6 py-3">
              <div class="flex flex-wrap gap-2">
                <div v-for="user in store.users" :key="user.id"
                  class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-background border transition-all hover:scale-105"
                  :class="user.id === store.currentUser?.id ? 'border-primary text-primary' : 'border-accent/30 text-accent'">
                  <span class="w-1.5 h-1.5 rounded-full"
                    :class="user.id === store.currentUser?.id ? 'bg-primary' : 'bg-accent'"></span>
                  {{ user.nickname }}
                  <span v-if="user.id === store.currentUser?.id" class="text-[10px] text-muted-foreground">(tú)</span>
                </div>
              </div>
            </div>
          </div>
        </transition>
      </header>

      <main class="flex-1 flex flex-col overflow-hidden relative">
        <div class="absolute inset-0 opacity-[0.02] pointer-events-none">
          <div class="absolute inset-0"
            style="background-image: radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0); background-size: 40px 40px;">
          </div>
        </div>

        <ScrollArea class="flex-1 w-full p-4 relative z-10" ref="scrollAreaRef">
          <div class="max-w-3xl mx-auto flex flex-col gap-4 pb-4">
            <transition enter-active-class="transition duration-500 ease-out" enter-from-class="opacity-0 scale-95"
              enter-to-class="opacity-100 scale-100">
              <Card v-if="store.messages.length === 0"
                class="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-muted-foreground/20 bg-card/50 backdrop-blur-sm">
                <div
                  class="w-20 h-20 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-muted-foreground/50" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 class="text-lg font-semibold text-foreground mb-2">No hay mensajes aún</h3>
                <p class="text-sm text-muted-foreground mb-4">Sé el primero en iniciar la conversación</p>
                <div class="flex items-center gap-2 text-xs text-muted-foreground">
                  <kbd class="px-2 py-1 text-[10px] font-semibold bg-muted border border-border rounded">Ctrl</kbd>
                  <span>+</span>
                  <kbd class="px-2 py-1 text-[10px] font-semibold bg-muted border border-border rounded">Enter</kbd>
                  <span>para enviar</span>
                </div>
              </Card>
            </transition>

            <transition-group name="message" enter-active-class="transition duration-300 ease-out"
              enter-from-class="opacity-0 translate-y-4" enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-200 ease-in" leave-from-class="opacity-100"
              leave-to-class="opacity-0">
              <ChatMessage v-for="msg in store.messages" :key="msg.id" :message="msg"
                :is-own-message="msg.userId === store.currentUser?.id" />
            </transition-group>
          </div>
        </ScrollArea>

        <div class="relative">
          <div
            class="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent to-background/50 pointer-events-none">
          </div>
          <div class="p-4 border-t-2 border-primary/10 bg-background/95 backdrop-blur-xl shadow-2xl">
            <div class="max-w-3xl mx-auto">
              <ChatInput @send="sendMessage" />
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.message-move {
  transition: transform 0.3s ease;
}
</style>