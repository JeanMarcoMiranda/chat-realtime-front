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
        <Avatar :class="[
            'h-9 w-9 border-2 ring-2 ring-offset-2',
            isOwnMessage
                ? 'border-primary ring-primary/20'
                : 'border-accent ring-accent/20'
        ]">
            <AvatarImage :src="`https://api.dicebear.com/7.x/avataaars/svg?seed=${message.nickname}`" />
            <AvatarFallback :class="[
                'font-semibold text-xs',
                isOwnMessage
                    ? 'bg-primary/10 text-primary'
                    : 'bg-accent/10 text-accent'
            ]">
                {{ message.nickname.substring(0, 2).toUpperCase() }}
            </AvatarFallback>
        </Avatar>

        <div :class="['flex flex-col gap-1', isOwnMessage ? 'items-end' : 'items-start']">
            <div class="flex items-center gap-2">
                <span :class="[
                    'text-xs font-semibold',
                    isOwnMessage ? 'text-primary' : 'text-accent'
                ]">
                    {{ message.nickname }}
                </span>
                <span class="text-[10px] text-muted-foreground/70">
                    {{ dayjs(message.timestamp).format('HH:mm') }}
                </span>
            </div>

            <Card :class="[
                'px-4 py-2.5 text-sm shadow-md max-w-md transition-all hover:shadow-lg',
                isOwnMessage
                    ? 'bg-primary text-primary-foreground border-primary/20'
                    : 'bg-card text-card-foreground border-accent/30 hover:border-accent/50'
            ]">
                <p class="leading-relaxed">{{ message.content }}</p>
            </Card>
        </div>
    </div>
</template>