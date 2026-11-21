import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'
import './Header.css'

function Header({ user }){
    // "Ali Hassan" -> "AH"
    const initials = user ? user.name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase() : ""

    return(
        <header>
            <Link to="/" className="brand">
                <img src={logo} alt="Ghandour Clinic logo" className="brand-logo"/>
                <span>GHANDOUR CLINIC</span>
            </Link>
            <nav>
                <Link className="nav-links" to="/">Home</Link>
                <a className="nav-links" href="/#services">Services</a>

            </nav>
            <div className="nav-right">
                {user ? (
                    <Link className="user-chip" to="/account">
                        <span className="avatar">{initials}</span>
                        <span>{user.name.split(" ")[0]}</span>
                    </Link>
                ) : (
                    <Link className="sign-link" to="/account">Sign in</Link>
                )}
                <Link className="red-btn" to="/book">Book now</Link>
            </div>
        </header>
    )
}
export default Header;
