import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'
import './AdminHeader.css'

function AdminHeader(){
    return(
        <header className="admin-header">
            <div className="admin-brand">
                <img src={logo} alt="Ghandour Clinic logo" className="admin-logo"/>
                <span className="admin-name">GHANDOUR CLINIC</span>
                <span className="admin-badge">Admin</span>
            </div>
            <Link className="logout-link" to="/">Log out</Link>
        </header>
    )
}
export default AdminHeader;
