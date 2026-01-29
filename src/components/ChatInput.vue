<script setup lang="ts">
import { ref } from 'vue';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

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
    <div class="flex gap-2 w-full">
        <Input v-model="content" @keyup.enter="sendMessage" placeholder="Escribe un mensaje..." class="flex-1" />
        <Button @click="sendMessage" :disabled="!content.trim()" size="icon">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
        </Button>
    </div>
</template>