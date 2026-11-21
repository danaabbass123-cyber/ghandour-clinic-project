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
    // All patient accounts
    const [users, setUsers] = useState([])
    // The patient who is signed in (null = nobody)
    const [user, setUser] = useState(null)
    // false until we finished reading localStorage
    const [loaded, setLoaded] = useState(false)

    // 1) Load: runs once when the app opens
    useEffect(() => {
        setBookings(getBookings())
        setUsers(getUsers())
        setUser(getUser())
        setLoaded(true)
    }, [])

    // 2) Save: runs each time bookings change
    useEffect(() => {
        if (!loaded) return
        saveBookings(bookings)
    }, [bookings, loaded])

    // Save: runs each time the accounts change
    useEffect(() => {
        if (!loaded) return
        saveUsers(users)
    }, [users, loaded])

    // Save: runs each time someone signs in or logs out
    useEffect(() => {
        if (!loaded) return
        saveUser(user)
    }, [user, loaded])

    // Which page are we on? The admin page gets its own header and footer
    const location = useLocation()
    const isAdmin = location.pathname === "/admin"

    return (
        <>
            {isAdmin ? <AdminHeader/> : <Header user={user}/>}
            {/* Show the pages only after the saved data is loaded */}
            {loaded ? (
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    {/* Booking needs an account: no user = go to the sign in page first */}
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
