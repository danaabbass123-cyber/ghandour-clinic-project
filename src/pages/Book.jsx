import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import PatientForm from '../components/PatientForm/PatientForm'
import BranchSelect from '../components/BranchSelect/BranchSelect'
import Calendar from '../components/Calendar/Calendar'
import TimeSlots from '../components/TimeSlots/TimeSlots'
import { formatDate, toDayString } from '../data/schedule'
import { getBranchAppointments, addBooking, getUserBookings } from '../utils/storageUtils'
import './Book.css'

function Book({ user }) {
  const [name, setName] = useState(user ? user.name : "")
  const [phone, setPhone] = useState(user ? user.phone : "")
  const [branch, setBranch] = useState("")
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState("")
  const [confirmed, setConfirmed] = useState(null)
  const [error, setError] = useState("")
  const [appointments, setAppointments] = useState([])
  const [saving, setSaving] = useState(false)
  const [activeBooking, setActiveBooking] = useState(null) // an upcoming appointment the patient already has

  // a patient can only have one upcoming (not fulfilled) appointment
  useEffect(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    getUserBookings()
      .then((list) => setActiveBooking(list.find((b) => b.status === "confirmed" && b.dateValue >= today) || null))
      .catch(() => setActiveBooking(null))
  }, [])

  // get the appointments of the chosen branch from the database
  function loadAppointments(theBranch) {
    if (theBranch === "") {
      setAppointments([])
      return
    }
    getBranchAppointments(theBranch)
      .then((list) => setAppointments(list))
      .catch((err) => setError("Could not load the appointments: " + err.message))
  }

  useEffect(() => {
    loadAppointments(branch)
  }, [branch])

  function chooseBranch(newBranch) {
    setBranch(newBranch)
    setSelectedDate(null)
    setSelectedTime("")
  }

  function chooseDate(date) {
    setSelectedDate(date)
    setSelectedTime("")
  }

  const dateText = selectedDate ? formatDate(selectedDate) : ""

  // the days that still have at least one free appointment (for the calendar)
  const openDays = appointments.filter((a) => !a.isBooked).map((a) => a.day)

  // the appointments of the chosen day (for the time buttons)
  const dayAppointments = selectedDate ? appointments.filter((a) => a.day === toDayString(selectedDate)) : []
  const times = dayAppointments.map((a) => a.time)
  const bookedTimes = dayAppointments.filter((a) => a.isBooked).map((a) => a.time)

  async function handleConfirm() {
    if (name.trim() === "" || phone.trim() === "") {
      setError("Please enter your name and phone number.")
      return
    }
    if (branch === "") {
      setError("Please choose a branch.")
      return
    }
    if (selectedDate === null || selectedTime === "") {
      setError("Please choose a day and a time.")
      return
    }
    if (bookedTimes.includes(selectedTime)) {
      setError("Sorry, this time is already booked. Please choose another one.")
      return
    }

    const appointment = dayAppointments.find((a) => a.time === selectedTime)

    try {
      setSaving(true)
      // save the booking in the database
      await addBooking(appointment.id)
      // the booking is saved on the signed in account, so confirm with the account's name and phone
      setConfirmed({ name: user.name, phone: user.phone, branch, date: dateText, time: selectedTime })
      setError("")
    } catch (err) {
      // e.g. someone else booked this time a moment ago
      setError(err.message)
      loadAppointments(branch)
    } finally {
      setSaving(false)
    }
  }

  if (confirmed) {
    return (
      <div className="confirm-page">
        <div className="confirm-card">
          <div className="confirm-check">✓</div>
          <h2>Thank you {confirmed.name}!</h2>
          <p>
            Your appointment is at the <b>{confirmed.branch}</b> branch on <b>{confirmed.date}</b> at <b>{confirmed.time}</b>.
          </p>
          <p className="confirm-note">We will call you on {confirmed.phone} if anything changes.</p>
          <Link className="red-btn" to="/">Back to home</Link>
        </div>
      </div>
    )
  }

  return (
    <main className="book-page">
      <section className="book-hero">
        <span className="hero-tag">Online booking</span>
        <h1>Book your <em>appointment</em></h1>
        <p>Fill in your details, choose a branch, then pick a day and time that suits you.</p>

        {/* the patient already has an upcoming appointment (one at a time) */}
        {activeBooking ? (
          <div className="active-notice">
            <p>
              You already have an appointment on <b>{activeBooking.date}</b> at <b>{activeBooking.time}</b> ({activeBooking.branch} branch).
              To book another time, cancel it first.
            </p>
            <Link className="outline-btn" to="/account">Go to my appointments</Link>
          </div>
        ) : null}
      </section>

      <div className="book-layout">
          <div className="book-steps">
            <div className="step-card">
              <div className="step-title">
                <span className="step-number">1</span>
                <h3>Your details</h3>
              </div>
              <PatientForm name={name} phone={phone} setName={setName} setPhone={setPhone} />
            </div>

            <div className="step-card">
              <div className="step-title">
                <span className="step-number">2</span>
                <h3>Choose a branch</h3>
              </div>
              <BranchSelect branch={branch} onSelectBranch={chooseBranch} />
            </div>

            <div className="step-card">
              <div className="step-title">
                <span className="step-number">3</span>
                <h3>Pick a day</h3>
              </div>
              {branch === "" ? <p className="hint">Choose a branch first to see the open days.</p> : null}
              <Calendar openDays={openDays} selectedDate={selectedDate} onSelectDate={chooseDate} />
            </div>
          </div>

          <aside className="book-side">
            <div className="step-card">
              <div className="step-title">
                <span className="step-number">4</span>
                <h3>Pick a time</h3>
              </div>
              {selectedDate ? (
                <>
                  <p className="hint">{dateText}</p>
                  <TimeSlots times={times} bookedTimes={bookedTimes} selectedTime={selectedTime} onSelectTime={setSelectedTime} />
                </>
              ) : (
                <p className="hint">Pick a day in the calendar to see the times.</p>
              )}
            </div>

            <div className="summary-card">
              <h3>Your appointment</h3>
              <div className="summary-row"><span>Name</span><b>{name ? name : "—"}</b></div>
              <div className="summary-row"><span>Branch</span><b>{branch ? branch : "—"}</b></div>
              <div className="summary-row"><span>Date</span><b>{selectedDate ? dateText : "—"}</b></div>
              <div className="summary-row"><span>Time</span><b>{selectedTime ? selectedTime : "—"}</b></div>

              {error ? <p className="error">{error}</p> : null}

              <button className="red-btn confirm-btn" onClick={handleConfirm} disabled={saving || activeBooking !== null}>
                {saving ? "Booking..." : "Confirm reservation"}
              </button>
            </div>
          </aside>
        </div>
    </main>
  )
}

export default Book
