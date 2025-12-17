const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString( {
    })
}

const MessageCard = ({
    message,
    onLike,
    onReport,
    onDelete,
    currentUserId,
    actionsDisabled,
}) => {
    const isOwner = currentUserId === message.userId
    const isLiked = message.likedBy?.includes(currentUserId)

    return (
        <div className="message-card">
            <div className="message-meta">
                <span className="message-author">@{message.username}</span>
                <span className="message-time">
                    {formatDate(message.createdAt)}
                </span>
            </div>
            <div className="message-content">{message.content}</div>
            <div className="message-actions">
                <button
                    className={`action-button ${isLiked ? 'liked' : ''}`}
                    onClick={() => onLike(message.id)}
                    disabled={actionsDisabled}
                >
                    ❤️ {message.likes || 0}
                </button>
                <button
                    className="action-button"
                    onClick={() => onReport(message.id)}
                    disabled={actionsDisabled}
                >
                    🚩 {message.reports || 0}
                </button>
                {isOwner && (
                    <button
                        className="action-button delete"
                        onClick={() => onDelete(message.id)}
                        disabled={actionsDisabled}
                    >
                        Удалить
                    </button>
                )}
            </div>
        </div>
    )
}

export default MessageCard

