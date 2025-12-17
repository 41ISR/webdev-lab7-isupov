import MessageCard from './MessageCard'

const Feed = ({
    title = 'Сообщения',
    messages,
    loading,
    error,
    onLike,
    onReport,
    onDelete,
    currentUserId,
    actionsDisabled,
}) => {
    return (
        <div className="messages-section">
            <div className="container">
                <h2 className="section-title">{title}</h2>
                {loading && <p className="loading-text">Загрузка сообщений...</p>}
                {error && <div className="auth-error">{error}</div>}
                {!loading && messages?.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-state-icon">💬</div>
                        <p className="empty-state-text">Сообщений пока нет</p>
                    </div>
                )}
                <div className="messages-grid">
                    {messages?.map((message) => (
                        <MessageCard
                            key={message.id}
                            message={message}
                            onLike={onLike}
                            onReport={onReport}
                            onDelete={onDelete}
                            currentUserId={currentUserId}
                            actionsDisabled={actionsDisabled}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Feed