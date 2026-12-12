import { useState, useEffect } from "react"
import { Routes, Route, Navigate, useLocation } from "react-router-dom"
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import AdminHeader from "./components/AdminHeader/AdminHeader"
import AdminFooter from "./components/AdminFooter/AdminFooter"
import Home from "./pages/Home"
import Book from "./pages/Book"
import Admin from "./pages/Admin"
import Account from "./pages/Account"
import AdminLogin from "./pages/AdminLogin"
import NoAccess from "./pages/NoAccess"
import { getUser, saveUser } from "./utils/storageUtils"

function App() {
    const [user, setUser] = useState(null)
    const [loaded, setLoaded] = useState(false)
    // why the user was signed out (shown on the admin sign in page)
    const [sessionNotice, setSessionNotice] = useState(null)

    useEffect(() => {
        setUser(getUser())
        setLoaded(true)
    }, [])

    useEffect(() => {
        if (!loaded) return
        saveUser(user)
    }, [user, loaded])

    const location = useLocation()
    // another tab signed in or out: use the same user here (the cookie is shared by all tabs)
    useEffect(() => {
        function onStorage(e) {
            if (e.key === "user") {
                setUser(getUser())
            }
        }
        window.addEventListener("storage", onStorage)
        return () => window.removeEventListener("storage", onStorage)
    }, [])

    // the backend ended the session (token expired, or another admin signed in)
    useEffect(() => {
        // the routes below then send the user to the right sign in page
        function onSessionEnded(e) {
            setSessionNotice(e.detail)
            setUser(null)
        }
        window.addEventListener("session-ended", onSessionEnded)
        return () => window.removeEventListener("session-ended", onSessionEnded)
    }, [])

    // signed in again: the old message is not needed anymore
    useEffect(() => {
        if (user) setSessionNotice(null)
    }, [user])
    // admin header and footer on the admin pages (a signed in patient keeps the normal ones)
    const isPatient = user !== null && user.role !== "admin"
    const isAdmin = location.pathname.startsWith("/admin") && !isPatient

    return (
        <>
            {isAdmin ? <AdminHeader user={user} setUser={setUser}/> : <Header user={user}/>}
            {loaded ? (
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/book" element={user ? <Book user={user}/> : <Navigate to="/account" state={{ from: "/book" }}/>}/>
                    <Route path="/account" element={<Account user={user} setUser={setUser}/>}/>
                    <Route path="/admin" element={isPatient ? <NoAccess/> : user ? <Admin/> : <Navigate to="/admin/login"/>}/>
                    <Route path="/admin/login" element={isPatient ? <NoAccess/> : user ? <Navigate to="/admin"/> : <AdminLogin setUser={setUser} notice={sessionNotice}/>}/>
                </Routes>
            ) : null}
            {isAdmin ? <AdminFooter/> : <Footer/>}
        </>
    )
}

export default App
