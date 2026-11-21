import './TimeSlots.css'

function TimeSlots({ times, bookedTimes, selectedTime, onSelectTime }) {
  return (
    <div className="time-slots">
      {times.map((time) => {
        const isBooked = bookedTimes.includes(time)
        return (
          <button
            key={time}
            className={selectedTime === time ? "slot selected" : "slot"}
            disabled={isBooked}
            title={isBooked ? "Already booked" : ""}
            onClick={() => onSelectTime(time)}
          >
            {time}
          </button>
        )
      })}
    </div>
  )
}

export default TimeSlots
