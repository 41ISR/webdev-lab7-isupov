import { create } from 'zustand'
import { api } from '../api/api'

const STORAGE_KEY = 'feedback_token'

export const useAuthStore = create((set, get) => ({
    token: localStorage.getItem(STORAGE_KEY) || '',
    user: null,
    loading: false,
    error: '',

    init: async () => {
        const token = get().token
        if (!token) return
        set({ loading: true, error: '' })
        try {
            const user = await api.me(token)
            set({ user, loading: false })
        } catch (err) {
            console.error(err)
            localStorage.removeItem(STORAGE_KEY)
            set({ token: '', user: null, loading: false, error: '' })
        }
    },

    register: async (payload) => {
        set({ loading: true, error: '' })
        try {
            const res = await api.register(payload)
            localStorage.setItem(STORAGE_KEY, res.token)
            set({ token: res.token, user: res.user, loading: false })
            return res
        } catch (err) {
            set({ loading: false, error: err.message || 'Ошибка регистрации' })
            throw err
        }
    },

    login: async (payload) => {
        set({ loading: true, error: '' })
        try {
            const res = await api.login(payload)
            localStorage.setItem(STORAGE_KEY, res.token)
            set({ token: res.token, user: res.user, loading: false })
            return res
        } catch (err) {
            set({ loading: false, error: err.message || 'Ошибка входа' })
            throw err
        }
    },

    logout: () => {
        localStorage.removeItem(STORAGE_KEY)
        set({ token: '', user: null, error: '' })
    },
}))

