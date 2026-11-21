import './BranchSelect.css'

const branches = [
  { name: "Nabatieh", days: "Monday & Friday", short: "Mon, Fri" },
  { name: "Ghaziyeh", days: "Tuesday, Wednesday & Thursday", short: "Tue, Wed, Thu" },
]

// compact = small cards without the pin (used on the admin page)
function BranchSelect({ branch, onSelectBranch, compact }) {
  return (
    <div className={compact ? "branch-select compact" : "branch-select"}>
      {branches.map((item) => (
        <button
          key={item.name}
          className={branch === item.name ? "branch-card selected" : "branch-card"}
          onClick={() => onSelectBranch(item.name)}
        >
          {compact ? null : <span className="branch-pin">📍</span>}
          <span>
            <b>{item.name}</b>
            <small>{compact ? item.short : item.days}</small>
          </span>
        </button>
      ))}
    </div>
  )
}

export default BranchSelect
