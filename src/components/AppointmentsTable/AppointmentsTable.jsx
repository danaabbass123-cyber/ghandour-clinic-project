import { useState } from 'react'
import './AppointmentsTable.css'

const filters = ["All", "Nabatieh", "Ghaziyeh", "Online", "Manual"]

function AppointmentsTable({ bookings, onCancel, onFulfill }) {
  const [filter, setFilter] = useState("All")
  // a visit can be marked as done on its day or after it
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const shown = bookings.filter((b) => filter === "All" || b.branch === filter || b.source === filter)

  return (
    <div>
      <div className="filters">
        {filters.map((f) => (
          <button
            key={f}
            className={filter === f ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <table className="appointments-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Phone</th>
            <th>Branch</th>
            <th>Date</th>
            <th>Time</th>
            <th>Source</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {shown.length === 0 ? (
            <tr>
              <td colSpan="8" className="table-empty">No appointments here yet.</td>
            </tr>
          ) : (
            shown.map((b) => (
              <tr key={b.id}>
                <td><b>{b.name}</b></td>
                <td>{b.phone}</td>
                <td>{b.branch}</td>
                <td>{b.date}</td>
                <td>{b.time}</td>
                <td>
                  <span className={b.source === "Online" ? "source online" : "source manual"}>{b.source}</span>
                </td>
                <td>
                  <span className={b.status === "fulfilled" ? "status done" : "status upcoming"}>
                    {b.status === "fulfilled" ? "Done" : "Not done yet"}
                  </span>
                </td>
                <td>
                  {b.status === "confirmed" ? (
                    <div className="row-actions">
                      {b.dateValue <= today ? (
                        <button className="done-btn" onClick={() => onFulfill(b.id)}>Mark as done</button>
                      ) : null}
                      <button className="cancel-btn" onClick={() => onCancel(b.id)}>Cancel</button>
                    </div>
                  ) : null}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default AppointmentsTable
