<script setup lang="ts">
import { ref } from 'vue'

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
    <div class="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <form @submit.prevent="handleSubmit" class="pb-8 bg-white rounded-lg shadow-md w-96">
            <h2 class="text-2xl font-bold mb-6 text-center text-gray-800">Unirse al Chat</h2>

            <div class="mb-4">
                <input v-model="nickname" type="text" placeholder="Tu nickname..."
                    class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <p v-if="error" class="text-red-500 text-sm mt-2">{{ error }}</p>
            </div>

            <button type="submit"
                class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">Entrar</button>
        </form>
    </div>
</template>