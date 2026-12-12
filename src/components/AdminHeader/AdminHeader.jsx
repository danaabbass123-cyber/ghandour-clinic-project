import { useNavigate } from 'react-router-dom'
import { logoutUser } from '../../utils/storageUtils'
import logo from '../../assets/logo.png'
import './AdminHeader.css'

function AdminHeader({ user, setUser }){
    const navigate = useNavigate()

    async function logout() {
        try {
            await logoutUser()
        } catch (err) {
            // even if the server can't be reached, sign out on this side
        }
        setUser(null)
        navigate("/admin/login")
    }

    return(
        <header className="admin-header">
            <div className="admin-brand">
                <img src={logo} alt="Ghandour Clinic logo" className="admin-logo"/>
                <span className="admin-name">GHANDOUR CLINIC</span>
                <span className="admin-badge">Admin</span>
            </div>
            {user ? <button className="logout-link" onClick={logout}>Log out</button> : null}
        </header>
    )
}
export default AdminHeader;
