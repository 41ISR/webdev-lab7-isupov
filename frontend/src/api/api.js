const API_URL = 'http://localhost:3001/api'

async function handleResponse(response) {
    let data = null
    try {
        data = await response.json()
    } catch {
        data = null
    }

    if (!response.ok) {
        const message = data?.error || data?.message || 'Request failed'
        throw new Error(message)
    }

    return data
}

const authHeader = (token) =>
    token
        ? {
              Authorization: `Bearer ${token}`,
          }
        : {}

export const api = {
    register: async ({ username, password, email }) => {
        const res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, email }),
        })
        return handleResponse(res)
    },

    login: async ({ username, password }) => {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password }),
        })
        return handleResponse(res)
    },

    me: async (token) => {
        const res = await fetch(`${API_URL}/auth/me`, {
            headers: {
                ...authHeader(token),
            },
        })
        return handleResponse(res)
    },

    getMessages: async () => {
        const res = await fetch(`${API_URL}/messages`)
        return handleResponse(res)
    },

    createMessage: async (content, token) => {
        const res = await fetch(`${API_URL}/messages`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...authHeader(token),
            },
            body: JSON.stringify({ content }),
        })
        return handleResponse(res)
    },

    deleteMessage: async (id, token) => {
        const res = await fetch(`${API_URL}/messages/${id}`, {
            method: 'DELETE',
            headers: {
                ...authHeader(token),
            },
        })
        return handleResponse(res)
    },

    toggleLike: async (id, token) => {
        const res = await fetch(`${API_URL}/messages/${id}/like`, {
            method: 'POST',
            headers: {
                ...authHeader(token),
            },
        })
        return handleResponse(res)
    },

    reportMessage: async (id, token) => {
        const res = await fetch(`${API_URL}/messages/${id}/report`, {
            method: 'POST',
            headers: {
                ...authHeader(token),
            },
        })
        return handleResponse(res)
    },

    getStats: async () => {
        const res = await fetch(`${API_URL}/stats`)
        return handleResponse(res)
    },
}
