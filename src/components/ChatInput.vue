<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits(['send']);
const content = ref('');

const sendMessage = () => {
    if (content.value.trim() && content.value.length <= 500) {
        emit('send', content.value);
        content.value = '';
    }
};
</script>

<template>
    <div class="p-4 bg-white border-t">
        <div class="flex gap-2">
            <input v-model="content" @keyup.enter="sendMessage" type="text" placeholder="Escribe un mensaje..."
                class="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button @click="sendMessage" :disabled="!content.trim()"
                class="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:opacity-50">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
            </button>
        </div>
    </div>
</template>