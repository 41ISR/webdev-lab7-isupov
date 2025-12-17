import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

const NavBar = () => {
    const navigate = useNavigate()
    const { user, logout } = useAuthStore()

    const handleLogout = () => {
        logout()
        navigate('/signin')
    }

    return (
        <div className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    Feedback
                </Link>
                <ul className="navbar-nav">
                    <li>
                        <Link className="navbar-link" to="/">
                            Домой
                        </Link>
                    </li>
                    {!user && (
                        <>
                            <li>
                                <Link className="navbar-link" to="/signin">
                                    Войти
                                </Link>
                            </li>
                            <li>
                                <Link className="navbar-link" to="/signup">
                                    Регистрация
                                </Link>
                            </li>
                        </>
                    )}
                    {user && (
                        <li className="navbar-user">
                            <span className="navbar-username">
                                @{user.username}
                            </span>
                            <button
                                className="button button-secondary button-sm"
                                onClick={handleLogout}
                            >
                                Выйти
                            </button>
                        </li>
                    )}
                </ul>
            </div>
        </div>
    )
}

export default NavBar