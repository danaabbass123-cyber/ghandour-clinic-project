
const schedule = [
  { day: "Monday", branch: "Nabatieh", times: ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00"] },
  { day: "Tuesday", branch: "Ghaziyeh", times: ["10:00", "11:00", "12:00", "13:00", "15:00", "16:00"] },
  { day: "Wednesday", branch: "Ghaziyeh", times: ["10:00", "11:00", "12:00", "13:00", "15:00", "16:00"] },
  { day: "Thursday", branch: "Ghaziyeh", times: ["10:00", "11:00", "12:00", "13:00", "15:00", "16:00"] },
  { day: "Friday", branch: "Nabatieh", times: ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00"] },
]

export const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
export const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

export default schedule

//hawalet l date la text.
export function formatDate(date) {
  return dayNames[date.getDay()] + " " + date.getDate() + " " + monthNames[date.getMonth()] + " " + date.getFullYear()
}
