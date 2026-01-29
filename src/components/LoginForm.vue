<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'

const emit = defineEmits(['login'])
const nickname = ref('')
const error = ref('')

const handleSubmit = () => {
    if (!nickname.value.trim()) {
        error.value = 'El nickname es obligatorio'
        return
    }

    if (nickname.value.length > 20) {
        error.value = 'Maximo 20 caracteres'
        return
    }

    emit('login', nickname.value);
}
</script>

<template>
    <div
        class="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-background via-muted/30 to-accent/5 p-4">
        <div class="w-full max-w-md space-y-6">
            <!-- Header decorativo -->
            <div class="text-center space-y-2">
                <div
                    class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                </div>
                <h1
                    class="text-3xl font-bold bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                    Bienvenido al Chat
                </h1>
                <p class="text-muted-foreground">Conecta y conversa en tiempo real</p>
            </div>

            <Card class="shadow-xl border-2 border-border hover:border-primary/30 transition-all duration-300">
                <CardHeader class="space-y-1 pb-4">
                    <CardTitle class="text-2xl font-bold text-foreground">Unirse al Chat</CardTitle>
                    <CardDescription class="text-muted-foreground">
                        Ingresa tu nickname para comenzar a chatear
                    </CardDescription>
                </CardHeader>
                <form @submit.prevent="handleSubmit">
                    <CardContent class="grid gap-4">
                        <div class="grid gap-2">
                            <label for="nickname"
                                class="text-sm font-semibold text-foreground leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                Nickname
                            </label>
                            <Input id="nickname" v-model="nickname" type="text" placeholder="Ej: Usuario123"
                                class="h-11 border-2 focus:border-primary focus:ring-primary/20 transition-all"
                                :class="error ? 'border-destructive focus:border-destructive' : ''" />
                            <transition enter-active-class="transition duration-200 ease-out"
                                enter-from-class="opacity-0 -translate-y-1" enter-to-class="opacity-100 translate-y-0"
                                leave-active-class="transition duration-150 ease-in"
                                leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-1">
                                <div v-if="error" class="flex items-center gap-2 text-destructive text-sm font-medium">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20"
                                        fill="currentColor">
                                        <path fill-rule="evenodd"
                                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                            clip-rule="evenodd" />
                                    </svg>
                                    {{ error }}
                                </div>
                            </transition>
                            <p class="text-xs text-muted-foreground">
                                Máximo 20 caracteres
                            </p>
                        </div>
                    </CardContent>
                    <CardFooter class="flex flex-col gap-3 pt-2">
                        <Button
                            class="w-full h-11 font-semibold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                            type="submit">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24"
                                stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            Entrar al Chat
                        </Button>
                        <p class="text-xs text-center text-muted-foreground">
                            Al entrar, aceptas las normas de la comunidad
                        </p>
                    </CardFooter>
                </form>
            </Card>

            <!-- Footer decorativo -->
            <div class="text-center">
                <p class="text-xs text-muted-foreground">
                    Powered by <span class="font-semibold text-accent">WebSocket</span> • Real-time Chat
                </p>
            </div>
        </div>
    </div>
</template>