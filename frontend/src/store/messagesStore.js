import { create } from 'zustand'
import { api } from '../api/api'
import { useAuthStore } from './authStore'

export const useMessagesStore = create((set, get) => ({
    messages: [],
    stats: null,
    loading: false,
    createLoading: false,
    error: '',

    loadMessages: async () => {
        set({ loading: true, error: '' })
        try {
            const data = await api.getMessages()
            set({ messages: data, loading: false })
        } catch (err) {
            set({
                loading: false,
                error: err.message || 'Не удалось загрузить сообщения',
            })
        }
    },

    loadStats: async () => {
        try {
            const stats = await api.getStats()
            set({ stats })
        } catch (err) {
            console.error(err)
        }
    },

    createMessage: async (content) => {
        const token = useAuthStore.getState().token
        if (!token) {
            throw new Error('Требуется авторизация')
        }
        set({ createLoading: true, error: '' })
        try {
            const message = await api.createMessage(content, token)
            set((state) => ({
                messages: [message, ...state.messages],
                createLoading: false,
            }))
            await get().loadStats()
            return message
        } catch (err) {
            set({
                createLoading: false,
                error: err.message || 'Не удалось создать сообщение',
            })
            throw err
        }
    },

    deleteMessage: async (id) => {
        const token = useAuthStore.getState().token
        if (!token) {
            throw new Error('Требуется авторизация')
        }
        try {
            await api.deleteMessage(id, token)
            set((state) => ({
                messages: state.messages.filter((m) => m.id !== id),
            }))
            await get().loadStats()
        } catch (err) {
            set({ error: err.message || 'Не удалось удалить сообщение' })
            throw err
        }
    },

    toggleLike: async (id) => {
        const token = useAuthStore.getState().token
        if (!token) {
            throw new Error('Требуется авторизация')
        }
        try {
            const updated = await api.toggleLike(id, token)
            set((state) => ({
                messages: state.messages.map((m) =>
                    m.id === id ? updated : m,
                ),
            }))
            await get().loadStats()
        } catch (err) {
            set({ error: err.message || 'Не удалось поставить лайк' })
            throw err
        }
    },

    reportMessage: async (id) => {
        const token = useAuthStore.getState().token
        if (!token) {
            throw new Error('Требуется авторизация')
        }
        try {
            await api.reportMessage(id, token)
            set((state) => ({
                messages: state.messages.map((m) =>
                    m.id === id
                        ? { ...m, reports: (m.reports || 0) + 1 }
                        : m,
                ),
            }))
            await get().loadStats()
        } catch (err) {
            set({ error: err.message || 'Не удалось пожаловаться' })
            throw err
        }
    },
}))

