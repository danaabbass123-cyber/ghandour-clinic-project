import { useState, useEffect } from 'react'
import PatientForm from '../components/PatientForm/PatientForm'
import BranchSelect from '../components/BranchSelect/BranchSelect'
import TimeSlots from '../components/TimeSlots/TimeSlots'
import AppointmentsTable from '../components/AppointmentsTable/AppointmentsTable'
import schedule, { dayNames, formatDate } from '../data/schedule'
import { getBookings, addBooking, deleteBooking } from '../utils/storageUtils'
import './Admin.css'

function Admin() {
  const [bookings, setBookings] = useState([])

  // the admin needs all the bookings, so it gets them from the database on mount
  useEffect(() => {
    setBookings(getBookings())
  }, [])

  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [branch, setBranch] = useState("")
  const [dateText, setDateText] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [message, setMessage] = useState("")
  const [isError, setIsError] = useState(false)

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const openDays = []
  for (let i = 1; i <= 35; i++) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i)
    const workDay = schedule.find((s) => s.day === dayNames[date.getDay()])
    if (workDay && workDay.branch === branch) {
      openDays.push({ text: formatDate(date), date: date, times: workDay.times })
    }
  }

  const chosenDay = openDays.find((d) => d.text === dateText)
  const times = chosenDay ? chosenDay.times : []
  const bookedTimes = bookings
    .filter((b) => b.branch === branch && b.date === dateText)
    .map((b) => b.time)

  const total = bookings.length
  const nabatieh = bookings.filter((b) => b.branch === "Nabatieh").length
  const ghaziyeh = bookings.filter((b) => b.branch === "Ghaziyeh").length

  function chooseBranch(newBranch) {
    setBranch(newBranch)
    setDateText("")
    setSelectedTime("")
    setMessage("")
  }

  function chooseDay(e) {
    setDateText(e.target.value)
    setSelectedTime("")
  }

  function cancelBooking(id) {
    deleteBooking(id)
    setBookings(bookings.filter((b) => b.id !== id))
  }

  function showError(text) {
    setMessage(text)
    setIsError(true)
  }

  function handleAdd() {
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

    const newBooking = { id: Date.now(), name, phone, branch, date: dateText, dateValue: chosenDay.date, time: selectedTime, source: "Manual" }
    addBooking(newBooking)
    setBookings([...bookings, newBooking])
    setMessage("Appointment added for " + name + ".")
    setIsError(false)
    setName("")
    setPhone("")
    setSelectedTime("")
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
          <AppointmentsTable bookings={bookings} onCancel={cancelBooking} />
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
          <select className="admin-select" value={dateText} onChange={chooseDay} disabled={branch === ""}>
            <option value="">{branch === "" ? "Choose a branch first" : "Choose a day"}</option>
            {openDays.map((d) => (
              <option key={d.text} value={d.text}>{d.text}</option>
            ))}
          </select>

          <p className="admin-label">Time</p>
          {dateText ? (
            <TimeSlots times={times} bookedTimes={bookedTimes} selectedTime={selectedTime} onSelectTime={setSelectedTime} />
          ) : (
            <p className="admin-hint">Choose a day to see the free times.</p>
          )}

          <button className="red-btn admin-add-btn" onClick={handleAdd}>Add appointment</button>
          {message ? <p className={isError ? "admin-msg error" : "admin-msg ok"}>{message}</p> : null}
        </aside>
      </div>
    </main>
  )
}

export default Admin
