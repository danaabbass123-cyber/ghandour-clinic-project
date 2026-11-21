import { dayNames, monthNames } from '../../data/schedule'
import './AppointmentCard.css'

// past = true for visits that already happened (no cancel button)
function AppointmentCard({ booking, past, onCancel }) {
  const date = booking.dateValue

  return (
    <div className={past ? "appt-card past" : "appt-card"}>
      <div className="appt-date">
        <b>{date.getDate()}</b>
        <small>{monthNames[date.getMonth()].slice(0, 3)}</small>
      </div>
      <div className="appt-info">
        <b>{dayNames[date.getDay()]} at {booking.time}</b>
        <p>{booking.branch} branch</p>
      </div>
      {past ? (
        <span className="appt-status done">Completed</span>
      ) : (
        <>
          <span className="appt-status up">Upcoming</span>
          <button className="appt-cancel" onClick={() => onCancel(booking.id)}>Cancel</button>
        </>
      )}
    </div>
  )
}

export default AppointmentCard
