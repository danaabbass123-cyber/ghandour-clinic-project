import { useState } from 'react'
import './AppointmentsTable.css'

const filters = ["All", "Nabatieh", "Ghaziyeh", "Online", "Manual"]

function AppointmentsTable({ bookings, onCancel }) {
  const [filter, setFilter] = useState("All")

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
            <th></th>
          </tr>
        </thead>
        <tbody>
          {shown.length === 0 ? (
            <tr>
              <td colSpan="7" className="table-empty">No appointments here yet.</td>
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
                  <button className="cancel-btn" onClick={() => onCancel(b.id)}>Cancel</button>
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
