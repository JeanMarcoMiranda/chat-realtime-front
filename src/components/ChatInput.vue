<script setup lang="ts">
import { ref, computed } from 'vue';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const emit = defineEmits(['send']);
const content = ref('');

const maxChars = 500;
const charCount = computed(() => content.value.length);
const isNearLimit = computed(() => charCount.value > maxChars * 0.8);
const isOverLimit = computed(() => charCount.value > maxChars);

const sendMessage = () => {
    if (content.value.trim() && content.value.length <= maxChars) {
        emit('send', content.value);
        content.value = '';
    }
};
</script>

<template>
    <div class="w-full space-y-2">
        <transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0" leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-1">
            <div v-if="charCount > 0" class="flex items-center justify-end gap-2 px-1">
                <span :class="[
                    'text-xs font-medium transition-colors',
                    isOverLimit
                        ? 'text-destructive'
                        : isNearLimit
                            ? 'text-primary'
                            : 'text-muted-foreground'
                ]">
                    {{ charCount }} / {{ maxChars }}
                </span>
                <div class="flex gap-0.5">
                    <div v-for="i in 5" :key="i" :class="[
                        'w-1 h-3 rounded-full transition-all duration-200',
                        charCount >= (maxChars / 5) * i
                            ? isOverLimit
                                ? 'bg-destructive'
                                : isNearLimit
                                    ? 'bg-primary'
                                    : 'bg-accent'
                            : 'bg-muted'
                    ]" />
                </div>
            </div>
        </transition>

        <div class="flex gap-2 w-full items-end">
            <div class="flex-1 relative">
                <Input v-model="content" @keyup.enter="sendMessage" placeholder="Escribe un mensaje..." :class="[
                    'h-11 border-2 pr-12 transition-all duration-200',
                    'focus:border-primary focus:ring-primary/20',
                    isOverLimit && 'border-destructive focus:border-destructive focus:ring-destructive/20'
                ]" :maxlength="maxChars + 50" />

                <transition enter-active-class="transition duration-200" enter-from-class="opacity-0 scale-75"
                    enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-150"
                    leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-75">
                    <div v-if="content.trim() && !isOverLimit"
                        class="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                        <span class="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"
                            style="animation-delay: 0ms"></span>
                        <span class="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"
                            style="animation-delay: 150ms"></span>
                        <span class="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"
                            style="animation-delay: 300ms"></span>
                    </div>
                </transition>
            </div>

            <Button @click="sendMessage" :disabled="!content.trim() || isOverLimit" size="icon"
                class="h-11 w-11 shadow-lg transition-all duration-300 disabled:opacity-50" :class="[
                    content.trim() && !isOverLimit
                        ? 'shadow-primary/30 hover:shadow-primary/50 hover:scale-105'
                        : ''
                ]">
                <svg xmlns="http://www.w3.org/2000/svg" :class="[
                    'transition-transform duration-300',
                    content.trim() && !isOverLimit ? 'h-5 w-5 rotate-0' : 'h-4 w-4 rotate-45'
                ]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                    stroke-linejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
            </Button>
        </div>

        <transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 translate-y-1"
            enter-to-class="opacity-100 translate-y-0" leave-active-class="transition duration-150 ease-in"
            leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 translate-y-1">
            <div v-if="isOverLimit" class="flex items-center gap-2 text-destructive text-xs font-medium px-1">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clip-rule="evenodd" />
                </svg>
                Has excedido el límite de caracteres
            </div>
            <p v-else-if="charCount === 0" class="text-xs text-muted-foreground px-1">
                <kbd class="px-1.5 py-0.5 text-[10px] font-semibold bg-muted border border-border rounded">Enter</kbd>
                para enviar
            </p>
        </transition>
    </div>
</template>