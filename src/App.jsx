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
import { getBookings, saveBookings, getUsers, saveUsers, getUser, saveUser } from "./utils/storageUtils"

function App() {
    const [bookings, setBookings] = useState([])
    const [users, setUsers] = useState([])
    const [user, setUser] = useState(null)
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
        setBookings(getBookings())
        setUsers(getUsers())
        setUser(getUser())
        setLoaded(true)
    }, [])

    useEffect(() => {
        if (!loaded) return
        saveBookings(bookings)
    }, [bookings, loaded])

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
                    <Route path="/book" element={user ? <Book bookings={bookings} setBookings={setBookings} user={user}/> : <Navigate to="/account" state={{ from: "/book" }}/>}/>
                    <Route path="/account" element={<Account users={users} setUsers={setUsers} user={user} setUser={setUser} bookings={bookings} setBookings={setBookings}/>}/>
                    <Route path="/admin" element={<Admin bookings={bookings} setBookings={setBookings}/>}/>
                </Routes>
            ) : null}
            {isAdmin ? <AdminFooter/> : <Footer/>}
        </>
    )
}

export default App
