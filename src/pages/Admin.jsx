import { useState, useEffect } from 'react'
import PatientForm from '../components/PatientForm/PatientForm'
import BranchSelect from '../components/BranchSelect/BranchSelect'
import TimeSlots from '../components/TimeSlots/TimeSlots'
import Calendar from '../components/Calendar/Calendar'
import AppointmentsTable from '../components/AppointmentsTable/AppointmentsTable'
import { formatDate, toDayString, fromDayString } from '../data/schedule'
import { getBookings, getBranchAppointments, addManualBooking, deleteBooking, fulfillBooking } from '../utils/storageUtils'
import './Admin.css'

function Admin() {
  const [bookings, setBookings] = useState([])
  const [appointments, setAppointments] = useState([])

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [branch, setBranch] = useState("")
  const [dateText, setDateText] = useState("") // the chosen day, e.g. "2026-12-08"
  const [selectedTime, setSelectedTime] = useState("")
  const [message, setMessage] = useState("")
  const [isError, setIsError] = useState(false)
  const [saving, setSaving] = useState(false)

  // the admin needs all the bookings, so it gets them from the database
  function loadBookings() {
    getBookings()
      .then((list) => setBookings(list))
      .catch((err) => showError("Could not load the bookings: " + err.message))
  }

  // the appointments of the chosen branch, from the database
  function loadAppointments(theBranch) {
    if (theBranch === "") {
      setAppointments([])
      return
    }
    getBranchAppointments(theBranch)
      .then((list) => setAppointments(list))
      .catch((err) => showError("Could not load the appointments: " + err.message))
  }

  // on mount
  useEffect(() => {
    loadBookings()
  }, [])

  useEffect(() => {
    loadAppointments(branch)
  }, [branch])

  // the coming days that still have free appointments (for the "Day" list)
  // today too (for walk-in patients), but only the times that haven't started yet
  const now = new Date()
  const today = toDayString(now)
  const timeNow = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0")
  const isLater = (a) => a.day > today || (a.day === today && a.time > timeNow)

  const openDays = []
  for (const a of appointments) {
    if (!a.isBooked && isLater(a) && !openDays.includes(a.day)) {
      openDays.push(a.day)
    }
  }

  const dayAppointments = appointments.filter((a) => a.day === dateText && isLater(a))
  const times = dayAppointments.map((a) => a.time)
  const bookedTimes = dayAppointments.filter((a) => a.isBooked).map((a) => a.time)

  const total = bookings.length
  const nabatieh = bookings.filter((b) => b.branch === "Nabatieh").length
  const ghaziyeh = bookings.filter((b) => b.branch === "Ghaziyeh").length

  function chooseBranch(newBranch) {
    setBranch(newBranch)
    setDateText("")
    setSelectedTime("")
    setMessage("")
  }

  function chooseDay(date) {
    setDateText(toDayString(date))
    setSelectedTime("")
  }

  async function cancelBooking(id) {
    try {
      await deleteBooking(id)
      setBookings(bookings.filter((b) => b.id !== id))
      // the time is free again
      loadAppointments(branch)
    } catch (err) {
      showError(err.message)
    }
  }

  // the patient came: mark the visit as done (fulfilled)
  async function markDone(id) {
    try {
      await fulfillBooking(id)
      loadBookings()
    } catch (err) {
      showError(err.message)
    }
  }

  function showError(text) {
    setMessage(text)
    setIsError(true)
  }

  async function handleAdd() {
    if (name.trim() === "" || phone.trim() === "") {
      showError("Enter the patient's name and phone.")
      return
    }
    if (branch === "") {
      showError("Choose a branch.")
      return
    }
    if (dateText === "" || selectedTime === "") {
      showError("Choose a day and a time.")
      return
    }
    if (bookedTimes.includes(selectedTime)) {
      showError("This time is already booked.")
      return
    }

    const appointment = dayAppointments.find((a) => a.time === selectedTime)

    try {
      setSaving(true)
      // save the booking in the database
      await addManualBooking(appointment.id, name.trim(), phone.trim())
      setMessage("Appointment added for " + name + ".")
      setIsError(false)
      setName("")
      setPhone("")
      setSelectedTime("")
    } catch (err) {
      showError(err.message)
    } finally {
      setSaving(false)
      // get the new lists from the database
      loadBookings()
      loadAppointments(branch)
    }
  }

  return (
    <main className="admin-page">
      <section className="admin-banner">
        <div>
          <span className="admin-tag">Admin dashboard</span>
          <h1>Manage <em>appointments</em></h1>
          <p>See online bookings and add appointments by hand, all in one place.</p>
        </div>
        <div className="admin-stats">
          <div className="stat-card"><small>Total</small><b>{total}</b></div>
          <div className="stat-card"><small>Nabatieh</small><b>{nabatieh}</b></div>
          <div className="stat-card"><small>Ghaziyeh</small><b>{ghaziyeh}</b></div>
        </div>
      </section>

      <div className="admin-layout">
        <div className="admin-card">
          <div className="admin-card-title">
            <span className="admin-number">1</span>
            <h3>All appointments</h3>
          </div>
          <AppointmentsTable bookings={bookings} onCancel={cancelBooking} onFulfill={markDone} />
        </div>

        <aside className="admin-card">
          <div className="admin-card-title">
            <span className="admin-number">2</span>
            <h3>Add appointment</h3>
          </div>
          <p className="admin-hint">For patients who call the clinic or walk in.</p>

          <PatientForm name={name} phone={phone} setName={setName} setPhone={setPhone} />

          <p className="admin-label">Branch</p>
          <BranchSelect branch={branch} onSelectBranch={chooseBranch} compact={true} />

          <p className="admin-label">Day</p>
          {branch === "" ? (
            <p className="admin-hint">Choose a branch first to see the open days.</p>
          ) : (
            <div className="admin-calendar">
              <Calendar openDays={openDays} selectedDate={dateText ? fromDayString(dateText) : null} onSelectDate={chooseDay} allowToday={true} />
            </div>
          )}

          <p className="admin-label">Time</p>
          {dateText ? (
            <>
              <p className="admin-hint">{formatDate(fromDayString(dateText))}</p>
              <TimeSlots times={times} bookedTimes={bookedTimes} selectedTime={selectedTime} onSelectTime={setSelectedTime} />
            </>
          ) : (
            <p className="admin-hint">Choose a day to see the free times.</p>
          )}

          <button className="red-btn admin-add-btn" onClick={handleAdd} disabled={saving}>
            {saving ? "Adding..." : "Add appointment"}
          </button>
          {message ? <p className={isError ? "admin-msg error" : "admin-msg ok"}>{message}</p> : null}
        </aside>
      </div>
    </main>
  )
}

export default Admin
