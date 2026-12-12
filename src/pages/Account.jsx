import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AuthForm from '../components/AuthForm/AuthForm'
import AppointmentCard from '../components/AppointmentCard/AppointmentCard'
import { getUserBookings, deleteBooking, logoutUser } from '../utils/storageUtils'
import './Account.css'

const reasons = [
  { icon: "⚡", title: "Book faster", text: "Your name and phone are filled in for you." },
  { icon: "📅", title: "See your appointments", text: "Upcoming and past visits, all in one list." },
  { icon: "✕", title: "Cancel easily", text: "Can't make it? Cancel in one click." },
]

function Account({ user, setUser }) {
  const location = useLocation()
  const fromBook = location.state ? location.state.from === "/book" : false
  const [mine, setMine] = useState([])
  const [loadError, setLoadError] = useState("")

  // getting my appointments from the db
  useEffect(() => {
    // don't show the previous user's appointments
    setMine([])
    setLoadError("")
    if (user === null) return
    getUserBookings()
      .then((bookings) => setMine(bookings))
      .catch((err) => setLoadError(err.message))
  }, [user])

  if (user === null) {
    return (
      <main className="account-page">
        <section className="account-banner">
          <div>
            <span className="account-tag">Patient account</span>
            <h1>Welcome to <em>your</em> clinic</h1>
            <p>
              {fromBook
                ? "Please sign in or create an account to book your appointment."
                : "Sign in to book faster and see all your appointments in one place."}
            </p>
          </div>
        </section>

        <div className="auth-layout">
          <AuthForm setUser={setUser} />

          <div className="why-card">
            <h2>Why create an account?</h2>
            {reasons.map((reason) => (
              <div className="why-item" key={reason.title}>
                <div className="why-icon">{reason.icon}</div>
                <div>
                  <b>{reason.title}</b>
                  <span>{reason.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    )
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  // upcoming = not fulfilled yet and from today on; the rest are past visits (done or missed)
  const isUpcoming = (b) => b.status === "confirmed" && b.dateValue >= today
  const upcoming = mine.filter(isUpcoming).sort((a, b) => a.dateValue - b.dateValue)
  const past = mine.filter((b) => !isUpcoming(b)).sort((a, b) => b.dateValue - a.dateValue)
  const firstName = user.name.split(" ")[0]

  async function logout() {
    try {
      await logoutUser()
    } catch (err) {
      // even if the server can't be reached, sign out on this side
    }
    setUser(null)
  }

  async function cancelBooking(id) {
    try {
      await deleteBooking(id)
      setMine(mine.filter((b) => b.id !== id))
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <main className="account-page">
      <section className="account-banner">
        <div>
          <span className="account-tag">My account</span>
          <h1>Welcome back, <em>{firstName}</em></h1>
          <p>Here are all the appointments you've made with us.</p>
        </div>
        <div className="account-stats">
          <div className="account-stat"><small>Upcoming</small><b>{upcoming.length}</b></div>
          <div className="account-stat"><small>Past visits</small><b>{past.length}</b></div>
        </div>
      </section>

      <div className="account-layout">
        <div className="account-card">
          <div className="account-title">
            <span className="account-number">1</span>
            <h3>My appointments</h3>
          </div>
          {loadError ? <p className="account-empty">Could not load your appointments: {loadError}</p> : null}

          <p className="account-sub first">Upcoming</p>
          {upcoming.length > 0 ? (
            upcoming.map((b) => <AppointmentCard key={b.id} booking={b} past={false} onCancel={cancelBooking} />)
          ) : (
            <p className="account-empty">No upcoming appointments.</p>
          )}

          <p className="account-sub">Past visits</p>
          {past.length > 0 ? (
            past.map((b) => <AppointmentCard key={b.id} booking={b} past={true} />)
          ) : (
            <p className="account-empty">No past visits yet.</p>
          )}
        </div>

        <div>
          <div className="new-book-card">
            <h3>Book a new appointment</h3>
            <p>Your details are already filled in. You only need to choose the branch, day and time.</p>
            <div className="filled">
              <div className="filled-row"><span>Name</span><span>{user.name}</span></div>
              <div className="filled-row"><span>Phone</span><span>{user.phone}</span></div>
            </div>
            <Link className="red-btn" to="/book">Book now</Link>
          </div>
          <button className="outline-btn logout-btn" onClick={logout}>Log out</button>
        </div>
      </div>
    </main>
  )
}

export default Account
