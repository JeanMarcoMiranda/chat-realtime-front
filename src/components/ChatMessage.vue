<script setup lang="ts">
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import type { Message } from '../types/chat.types';

dayjs.extend(relativeTime)

defineProps<{
    message: Message;
    isOwnMessage: boolean
}>()
</script>

<template>
    <div :class="['flex mb-4', isOwnMessage ? 'justify-end' : 'justify-start']">
        <div :class="[
            'max-w-[70%] px-4 py-2 rounded-lg shadow-sm',
            isOwnMessage ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'
        ]">
            <p v-if="!isOwnMessage" class="text-xs font-bold mb-1 opacity-75">
                {{ message.nickname }}
            </p>
            <p class="text-sm">{{ message.content }}</p>
            <p class="text-[10px] mt-1 text-right opacity-70">
                {{ dayjs(message.timestamp).format('HH:mm') }}
            </p>
        </div>
    </div>
</template>