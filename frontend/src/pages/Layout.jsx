import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from '../components/NavBar'
import { useAuthStore } from '../store/authStore'

const Layout = () => {
    const { init } = useAuthStore()

    useEffect(() => {
        init()
    }, [init])

    return (
        <div className="container">
            <NavBar />
            <Outlet />
        </div>
    )
}

export default Layout