<script setup lang="ts">
import { nextTick, watch, ref } from 'vue';
import { useChatStore } from './stores/chat.store';
import { useSocket } from './composables/useSocket';
import LoginForm from './components/LoginForm.vue';
import ChatMessage from './components/ChatMessage.vue';
import ChatInput from './components/ChatInput.vue';

const store = useChatStore();
const { connect, sendMessage } = useSocket();
const scrollContainer = ref<HTMLElement | null>(null);

const handleLogin = (nickname: string) => {
  connect(nickname);
};

watch(() => store.messages.length, async () => {
  await nextTick();
  if (scrollContainer.value) {
    scrollContainer.value.scrollTop = scrollContainer.value.scrollHeight;
  }
});
</script>

<template>
  <LoginForm v-if="!store.isConnected" @login="handleLogin" />

  <div v-else class="flex flex-col h-screen bg-gray-100">
    <header class="bg-blue-600 text-white p-4 shadow-md flex justify-between items-center">
      <h1 class="font-bold">Realtime Chat</h1>
      <span class="text-sm">{{ store.users.length }} usuarios conectados</span>
    </header>

    <div ref="scrollContainer" class="flex-1 overflow-y-auto p-4">
      <ChatMessage v-for="msg in store.messages" :key="msg.id" :message="msg"
        :is-own-message="msg.userId === store.currentUser?.id" />
    </div>

    <ChatInput @send="sendMessage" />
  </div>
</template>