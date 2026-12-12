import axios from "axios"
import { formatDate, toDayString, fromDayString } from "../data/schedule"

// Every function here talks to the backend (and the backend talks to MongoDB).
const REACT_APP_API_URL = "http://localhost:3000"

// axios.request({ method, url, data }) -> the backend answers { success, message, data }
const request = async (method, url, body) => {
  try {
    const response = await axios.request({
      method,
      url: `${REACT_APP_API_URL}/api${url}`,
      data: body,
      withCredentials: true, // send the login cookie (the JWT token) with every request
    })
    return response.data.data
  } catch (error) {
    // axios throws for 400, 401, 404, 500... : take the backend's message
    const data = error.response ? error.response.data : null
    if (!data) {
      throw new Error("Cannot reach the server. Is the backend running?")
    }
    // validation errors come as a list: show the first one
    const message = Array.isArray(data.error) ? data.error[0].msg : (data.message || "Server error. Please try again.")
    // the token is missing, expired or replaced (another admin signed in): sign out here too
    if (data.sessionEnded) {
      window.dispatchEvent(new CustomEvent("session-ended", { detail: message }))
    }
    throw new Error(message)
  }
}

// a booking from the database -> the shape the pages and components already use
const toBooking = (b) => {
  const day = fromDayString(b.appointment_id.date)
  return {
    id: b._id,
    name: b.user_id.name,
    phone: b.user_id.phone,
    branch: b.appointment_id.branch,
    date: formatDate(day),
    dateValue: day,
    time: b.appointment_id.starttime,
    source: b.source,
    status: b.status, // "confirmed" (not fulfilled yet) or "fulfilled" (the patient came)
  }
}

// an appointment from the database -> { id, day, time, isBooked }
const toAppointment = (a) => ({
  id: a._id,
  day: toDayString(fromDayString(a.date)),
  time: a.starttime,
  isBooked: a.isBooked,
})

// ---------- appointments ----------

// all the appointments of one branch (Book and Admin pages)
export const getBranchAppointments = async (branch) => {
  const appointments = await request("QUERY", "/appointments", { branch })
  return appointments.map(toAppointment)
}

// ---------- bookings ----------

// all bookings (Admin page)
export const getBookings = async () => {
  const bookings = await request("GET", "/bookings")
  return bookings.map(toBooking)
}

// the patient books online (Book page): the backend knows who it is from the token
export const addBooking = async (appointmentId) => {
  return await request("POST", "/bookings/" + appointmentId)
}

// the admin books for a patient who called or walked in (Admin page)
export const addManualBooking = async (appointmentId, name, phone) => {
  return await request("POST", "/bookings/manual/" + appointmentId, { name, phone })
}

// the bookings of the signed in user (Account page): the backend knows who it is from the token
export const getUserBookings = async () => {
  const bookings = await request("GET", "/bookings/me")
  return bookings.map(toBooking)
}

// cancel a booking (Account and Admin pages)
export const deleteBooking = async (id) => {
  return await request("PATCH", "/bookings/" + id + "/cancel")
}

// the admin marks a visit as done (Admin page)
export const fulfillBooking = async (id) => {
  return await request("PATCH", "/bookings/" + id + "/fulfill")
}

// ---------- users ----------

export const signupUser = async (name, phone, password, password2) => {
  return await request("POST", "/users/signup", { name, phone, password, password2 })
}

export const loginUser = async (phone, password) => {
  return await request("POST", "/users/login", { phone, password })
}

// the backend removes the token cookie
export const logoutUser = async () => {
  return await request("POST", "/users/logout")
}

// The signed in user stays in localStorage, so you stay signed in after a refresh.
// (This is only the "who is signed in" info. The real data is in the database.)
export const saveUser = (user) => {
  if (user) {
    localStorage.setItem('user', JSON.stringify(user))
  } else {
    localStorage.removeItem('user')
  }
}

export const getUser = () => {
  const user = localStorage.getItem("user");
  if (!user) return null
  const parsed = JSON.parse(user)
  // users saved before the database have no id: they need to sign in again
  return parsed.id ? parsed : null
};
