import { useState } from 'react'

const MAX_LENGTH = 500

const MessageForm = ({ onSubmit, loading, disabled }) => {
    const [content, setContent] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        if (!content.trim()) {
            setError('Введите текст сообщения')
            return
        }
        try {
            await onSubmit(content.trim())
            setContent('')
        } catch (err) {
            setError(err.message || 'Не удалось отправить сообщение')
        }
    }

    const remaining = MAX_LENGTH - content.length
    const tooLong = content.length > MAX_LENGTH

    return (
        <div className="create-message-card">
            <form className="create-message-form" onSubmit={handleSubmit}>
                <h3 className="create-message-title">Новое сообщение</h3>
                <textarea
                    className="textarea-field"
                    placeholder="Поделитесь своими мыслями..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    maxLength={MAX_LENGTH + 1}
                    disabled={loading || disabled}
                />
                <div className="form-actions">
                    <span
                        className={`character-count ${
                            remaining < 50 || tooLong ? 'warning' : ''
                        }`}
                    >
                        Осталось {Math.max(remaining, 0)} символов
                    </span>
                    <button
                        className="button button-primary"
                        type="submit"
                        disabled={loading || disabled || tooLong}
                    >
                        {loading ? 'Отправка...' : 'Отправить'}
                    </button>
                </div>
                {error && <div className="auth-error">{error}</div>}
                {disabled && (
                    <p className="text-light text-sm mt-4">
                        Войдите, чтобы отправлять сообщения
                    </p>
                )}
            </form>
        </div>
    )
}

export default MessageForm

