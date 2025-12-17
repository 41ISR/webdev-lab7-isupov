import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

const SignIn = () => {
    const navigate = useNavigate()
    const { login, error, loading, user, init } = useAuthStore()
    const [form, setForm] = useState({
        username: '',
        password: '',
    })
    const [localError, setLocalError] = useState('')

    useEffect(() => {
        init()
        if (user) {
            navigate('/')
        }
    }, [init, user, navigate])

    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLocalError('')
        if (!form.username || !form.password) {
            setLocalError('Введите логин и пароль')
            return
        }
        try {
            await login(form)
            navigate('/')
        } catch {
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-container">
                <h1 className="auth-title">Вход</h1>
                {(error || localError) && (
                    <div className="auth-error">{localError || error}</div>
                )}
                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label required" htmlFor="username">
                            Логин
                        </label>
                        <input
                            id="username"
                            name="username"
                            className="input-field"
                            placeholder="Ваш логин"
                            value={form.username}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="input-group">
                        <label className="input-label required" htmlFor="password">
                            Пароль
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            className="input-field"
                            placeholder="Пароль"
                            value={form.password}
                            onChange={handleChange}
                        />
                    </div>
                    <button
                        type="submit"
                        className="button button-primary"
                        disabled={loading}
                    >
                        {loading ? 'Входим...' : 'Войти'}
                    </button>
                </form>
                <div className="auth-footer">
                    <p>
                        Нет аккаунта? <Link to="/signup">Зарегистрироваться</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default SignIn