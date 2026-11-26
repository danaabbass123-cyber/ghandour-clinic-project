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
import { getUsers, saveUsers, getUser, saveUser } from "./utils/storageUtils"

function App() {
    const [users, setUsers] = useState([])
    const [user, setUser] = useState(null)
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        setUsers(getUsers())
        setUser(getUser())
        setLoaded(true)
    }, [])

    useEffect(() => {
        if (!loaded) return
        saveUsers(users)
    }, [users, loaded])

    useEffect(() => {
        if (!loaded) return
        saveUser(user)
    }, [user, loaded])

    const location = useLocation()
    const isAdmin = location.pathname === "/admin"

    return (
        <>
            {isAdmin ? <AdminHeader/> : <Header user={user}/>}
            {loaded ? (
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/book" element={user ? <Book user={user}/> : <Navigate to="/account" state={{ from: "/book" }}/>}/>
                    <Route path="/account" element={<Account users={users} setUsers={setUsers} user={user} setUser={setUser}/>}/>
                    <Route path="/admin" element={<Admin/>}/>
                </Routes>
            ) : null}
            {isAdmin ? <AdminFooter/> : <Footer/>}
        </>
    )
}

export default App
