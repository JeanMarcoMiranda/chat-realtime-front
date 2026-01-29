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
    <div class="flex flex-col items-center justify-center min-h-screen bg-muted/40 p-4">
        <Card class="w-full max-w-md">
            <CardHeader class="space-y-1">
                <CardTitle class="text-2xl font-bold text-center">Unirse al Chat</CardTitle>
                <CardDescription class="text-center">
                    Ingresa tu nickname para comenzar
                </CardDescription>
            </CardHeader>
            <form @submit.prevent="handleSubmit">
                <CardContent class="grid gap-4">
                    <div class="grid gap-2">
                        <label for="nickname"
                            class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Nickname</label>
                        <Input id="nickname" v-model="nickname" type="text" placeholder="Ej: Usuario123" />
                        <p v-if="error" class="text-destructive text-sm">{{ error }}</p>
                    </div>
                </CardContent>
                <CardFooter class="mt-4">
                    <Button class="w-full" type="submit">Entrar</Button>
                </CardFooter>
            </form>
        </Card>
    </div>
</template>