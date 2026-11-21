import { useState } from 'react'
import { Link } from 'react-router-dom'
import PatientForm from '../components/PatientForm/PatientForm'
import BranchSelect from '../components/BranchSelect/BranchSelect'
import Calendar from '../components/Calendar/Calendar'
import TimeSlots from '../components/TimeSlots/TimeSlots'
import schedule, { dayNames, monthNames, formatDate } from '../data/schedule'
import './Book.css'

function Book({ bookings, setBookings, user }) {
  // if the patient is signed in, their name and phone are already filled in
  const [name, setName] = useState(user ? user.name : "")
  const [phone, setPhone] = useState(user ? user.phone : "")
  const [branch, setBranch] = useState("")
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState("")
  const [confirmed, setConfirmed] = useState(null)
  const [error, setError] = useState("")

  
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
  const workDay = selectedDate ? schedule.find((s) => s.day === dayNames[selectedDate.getDay()]) : null
  const times = workDay ? workDay.times : []
  const bookedTimes = bookings// hone staamalna filter kermel nkhale l booking lal branch and date only
    .filter((b) => b.branch === branch && b.date === dateText)
    .map((b) => b.time)//map bas krmel bekhod l time

  function handleConfirm() {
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

    const newBooking = { id: Date.now(), name, phone, branch, date: dateText, dateValue: selectedDate, time: selectedTime, source: "Online" }
    setBookings([...bookings, newBooking])
    setConfirmed(newBooking)
    setError("")
  }

  // After confirming: only the thank-you card, on a screen that covers the header and footer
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
              <Calendar branch={branch} selectedDate={selectedDate} onSelectDate={chooseDate} />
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

              <button className="red-btn confirm-btn" onClick={handleConfirm}>Confirm reservation</button>
            </div>
          </aside>
        </div>
    </main>
  )
}

export default Book
