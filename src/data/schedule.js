// The weekly schedule (which branch is open on which day, and the times) is now in the database.
// The backend creates the appointments from it: see ghandour-clinic-backend/seed.js

export const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
export const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

export function formatDate(date) {
  return dayNames[date.getDay()] + " " + date.getDate() + " " + monthNames[date.getMonth()] + " " + date.getFullYear()
}

// Date -> "2026-12-08" (the format the backend uses for a day)
export function toDayString(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return date.getFullYear() + "-" + month + "-" + day
}

// "2026-12-08T00:00:00.000Z" (from the database) -> Date of that day
export function fromDayString(text) {
  const [year, month, day] = text.slice(0, 10).split("-")
  return new Date(Number(year), Number(month) - 1, Number(day))
}
