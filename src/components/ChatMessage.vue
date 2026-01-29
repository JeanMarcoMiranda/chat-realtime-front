<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card } from '@/components/ui/card'
import dayjs from 'dayjs'
import type { Message } from '../types/chat.types'

defineProps<{
    message: Message;
    isOwnMessage: boolean;
}>();
</script>

<template>
    <div :class="['flex gap-3 mb-6', isOwnMessage ? 'flex-row-reverse' : 'flex-row']">
        <Avatar class="h-9 w-9 border">
            <AvatarImage :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${message.nickname}`" />
            <AvatarFallback>{{ message.nickname.substring(0, 2).toUpperCase() }}</AvatarFallback>
        </Avatar>

        <div :class="['flex flex-col gap-1', isOwnMessage ? 'items-end' : 'items-start']">
            <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-muted-foreground">{{ message.nickname }}</span>
                <span class="text-[10px] text-muted-foreground">{{ dayjs(message.timestamp).format('HH:mm') }}</span>
            </div>

            <Card :class="[
                'px-4 py-2 text-sm shadow-sm max-w-md',
                isOwnMessage ? 'bg-primary text-primary-foreground' : 'bg-secondary'
            ]">
                {{ message.content }}
            </Card>
        </div>
    </div>
</template>