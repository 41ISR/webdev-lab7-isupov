import { useEffect } from 'react'
import Feed from '../components/Feed'
import MessageForm from '../components/MessageForm'
import { useMessagesStore } from '../store/messagesStore'
import { useAuthStore } from '../store/authStore'

const Board = () => {
    const {
        messages,
        stats,
        loading,
        createLoading,
        error,
        loadMessages,
        loadStats,
        createMessage,
        deleteMessage,
        toggleLike,
        reportMessage,
    } = useMessagesStore()
    const { user } = useAuthStore()

    useEffect(() => {
        loadMessages()
        loadStats()
    }, [loadMessages, loadStats])

    const handleCreate = async (content) => {
        await createMessage(content)
    }

    const handleLike = async (id) => {
        try {
            await toggleLike(id)
        } catch (err) {
            console.error(err)
        }
    }

    const handleReport = async (id) => {
        try {
            await reportMessage(id)
        } catch (err) {
            console.error(err)
        }
    }

    const handleDelete = async (id) => {
        try {
            await deleteMessage(id)
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <div className="home-page">
            <div className="home-header">
                <div className="container">
                    <div className="home-welcome">
                        <h1 className="welcome-text">Доска сообщений</h1>
                        {user && (
                            <p className="welcome-username">
                                Привет, {user.username}!
                            </p>
                        )}
                    </div>
                    <div className="home-stats">
                        <div className="stat-item">
                            <span className="stat-number">
                                {stats?.totalMessages ?? 0}
                            </span>
                            <span className="stat-label">Сообщений</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">
                                {stats?.totalUsers ?? 0}
                            </span>
                            <span className="stat-label">Пользователей</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">
                                {stats?.totalLikes ?? 0}
                            </span>
                            <span className="stat-label">Лайков</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">
                                {stats?.totalReports ?? 0}
                            </span>
                            <span className="stat-label">Жалоб</span>
                        </div>
                    </div>
                </div>
            </div>

            <section className="create-message-section">
                <div className="container">
                    <MessageForm
                        onSubmit={handleCreate}
                        loading={createLoading}
                        disabled={!user}
                    />
                </div>
            </section>

            <Feed
                title="Последние сообщения"
                messages={messages}
                loading={loading}
                error={error}
                onLike={handleLike}
                onReport={handleReport}
                onDelete={handleDelete}
                currentUserId={user?.id}
                actionsDisabled={!user}
            />
        </div>
    )
}

export default Board