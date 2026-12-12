import { dayNames, monthNames } from '../../data/schedule'
import './AppointmentCard.css'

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
        booking.status === "fulfilled"
          ? <span className="appt-status done">Done</span>
          : <span className="appt-status missed">Missed</span>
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
