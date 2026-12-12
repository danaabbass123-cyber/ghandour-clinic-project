import { useState } from 'react'
import { monthNames, toDayString } from '../../data/schedule'
import './Calendar.css'

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

// openDays: the days that still have free appointments, e.g. ["2026-12-08", "2026-12-09"]
// allowToday: the admin can also book today (walk-in patients)
function Calendar({ openDays, selectedDate, onSelectDate, allowToday = false }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const [month, setMonth] = useState(today.getMonth())
  const [year, setYear] = useState(today.getFullYear())

  function prevMonth() {
    if (month === 0) {
      setMonth(11)
      setYear(year - 1)
    } else {
      setMonth(month - 1)
    }
  }

  function nextMonth() {
    if (month === 11) {
      setMonth(0)
      setYear(year + 1)
    } else {
      setMonth(month + 1)
    }
  }

  const firstDay = new Date(year, month, 1).getDay()
  const blanks = (firstDay + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < blanks; i++) {
    cells.push(null)
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(new Date(year, month, d))
  }

  const isThisMonth = month === today.getMonth() && year === today.getFullYear()

  return (
    <div className="calendar">
      <div className="calendar-top">
        <button className="arrow" onClick={prevMonth} disabled={isThisMonth}>‹</button>
        <h4>{monthNames[month]} {year}</h4>
        <button className="arrow" onClick={nextMonth}>›</button>
      </div>

      <div className="calendar-grid">
        {weekDays.map((w) => (
          <span className="week-day" key={w}>{w}</span>
        ))}

        {cells.map((date, index) => {
          if (date === null) {
            return <span key={index}></span>
          }
          const isOpen = openDays.includes(toDayString(date)) && (allowToday ? date >= today : date > today)
          const isSelected = selectedDate && selectedDate.toDateString() === date.toDateString()
          return (
            <button
              key={index}
              className={isSelected ? "day selected" : isOpen ? "day open" : "day"}
              disabled={!isOpen}
              onClick={() => onSelectDate(date)}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>

      <div className="calendar-legend">
        <span><i className="dot open"></i>Available</span>
        <span><i className="dot selected"></i>Selected</span>
        <span><i className="dot"></i>Unavailable</span>
      </div>
    </div>
  )
}

export default Calendar
