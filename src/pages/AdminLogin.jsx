import { useNavigate, useLocation } from 'react-router-dom'
import useForm from '../hooks/useForm'
import { loginUser, logoutUser } from '../utils/storageUtils'
import './Account.css'
import '../components/AuthForm/AuthForm.css'

const tasks = [
  { icon: "📋", title: "See all appointments", text: "Online and manual bookings, in one table." },
  { icon: "➕", title: "Add appointments", text: "For patients who call the clinic or walk in." },
  { icon: "✓", title: "Mark visits as done", text: "So the patient can book their next visit." },
]

function AdminLogin({ setUser }) {
  const navigate = useNavigate()
  // e.g. "You were signed out because an admin signed in on another device."
  const location = useLocation()
  const notice = location.state ? location.state.message : null

  const signIn = useForm(
    { phone: "", password: "" },
    async (values) => {
      const found = await loginUser(values.phone.trim(), values.password)

      // a patient account can't open the dashboard: sign it out again
      if (found.role !== "admin") {
        await logoutUser()
        throw new Error("This account doesn't have admin access.")
      }

      setUser(found)
      navigate("/admin")
    }
  )

  return (
    <main className="account-page">
      <section className="account-banner">
        <div>
          <span className="account-tag">Admin area</span>
          <h1>Admin <em>sign in</em></h1>
          <p>Only the clinic staff can open the dashboard.</p>
        </div>
      </section>

      <div className="auth-layout">
        <div className="auth-card">
          <form onSubmit={signIn.handleSubmit}>
            <label className="auth-field">Phone number
              <input name="phone" value={signIn.values.phone} onChange={signIn.handleChange} placeholder="+96170000000" required />
            </label>
            <label className="auth-field">Password
              <input type="password" name="password" value={signIn.values.password} onChange={signIn.handleChange} placeholder="Your password" required />
            </label>
            <button type="submit" className="red-btn auth-btn" disabled={signIn.loading}>
              {signIn.loading ? "Signing in..." : "Sign in"}
            </button>
            <p className="auth-msg">{signIn.error ? signIn.error : notice}</p>
          </form>
        </div>

        <div className="why-card">
          <h2>In the dashboard you can</h2>
          {tasks.map((task) => (
            <div className="why-item" key={task.title}>
              <div className="why-icon">{task.icon}</div>
              <div>
                <b>{task.title}</b>
                <span>{task.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}

export default AdminLogin
