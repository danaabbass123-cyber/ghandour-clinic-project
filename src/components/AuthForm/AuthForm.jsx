import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import useForm from '../../hooks/useForm'
import './AuthForm.css'

function AuthForm({ users, setUsers, setUser }) {
  const [tab, setTab] = useState("in")
  const navigate = useNavigate()
  const location = useLocation()
  const goBackTo = location.state ? location.state.from : null

  function finishSignIn(theUser) {
    setUser(theUser)
    if (goBackTo) {
      navigate(goBackTo)
    }
  }

  const signIn = useForm(
    { phone: "", password: "" },
    async (values) => {
      const found = users.find((u) => u.phone === values.phone.trim() && u.password === values.password)
      if (!found) {
        throw new Error("Wrong phone number or password.")
      }
      finishSignIn(found)
    }
  )

  const signUp = useForm(
    { name: "", phone: "", password: "", password2: "" },
    async (values) => {
      if (values.name.trim() === "" || values.phone.trim() === "") {
        throw new Error("Fill in all the fields.")
      }
      if (!/^\+[1-9]\d{7,14}$/.test(values.phone.trim())) {
        throw new Error("Use the international format for your phone number, e.g. +96170123456")
      }
      const p = values.password
      if (p.length < 8 || !/[a-z]/.test(p) || !/[A-Z]/.test(p) || !/[0-9]/.test(p) || !/[^A-Za-z0-9]/.test(p)) {
        throw new Error("Your password needs at least 8 characters, with lowercase, uppercase, a number and a special character.")
      }
      if (values.password !== values.password2) {
        throw new Error("The passwords don't match.")
      }
      if (users.some((u) => u.phone === values.phone.trim())) {
        throw new Error("This phone number already has an account. Sign in instead.")
      }
      const newUser = { name: values.name.trim(), phone: values.phone.trim(), password: values.password }
      setUsers([...users, newUser])
      finishSignIn(newUser)
    }
  )

  return (
    <div className="auth-card">
      <div className="auth-tabs">
        <button className={tab === "in" ? "auth-tab active" : "auth-tab"} onClick={() => setTab("in")}>Sign in</button>
        <button className={tab === "up" ? "auth-tab active" : "auth-tab"} onClick={() => setTab("up")}>Sign up</button>
      </div>

      {tab === "in" ? (
        <form onSubmit={signIn.handleSubmit}>
          <label className="auth-field">Phone number
            <input name="phone" value={signIn.values.phone} onChange={signIn.handleChange} placeholder="+96170123456" required />
          </label>
          <label className="auth-field">Password
            <input type="password" name="password" value={signIn.values.password} onChange={signIn.handleChange} placeholder="Your password" required />
          </label>
          <button type="submit" className="red-btn auth-btn" disabled={signIn.loading}>
            {signIn.loading ? "Signing in..." : "Sign in"}
          </button>
          <p className="auth-msg">{signIn.error}</p>
          <p className="auth-demo">Try it: phone <b>+96170123456</b>, password <b>Abc@1234</b></p>
        </form>
      ) : (
        <form onSubmit={signUp.handleSubmit}>
          <label className="auth-field">Full name
            <input name="name" value={signUp.values.name} onChange={signUp.handleChange} placeholder="Ali Hassan" required />
          </label>
          <label className="auth-field">Phone number
            <input name="phone" value={signUp.values.phone} onChange={signUp.handleChange} placeholder="+96170123456" required />
          </label>
          <div className="auth-two">
            <label className="auth-field">Password
              <input type="password" name="password" value={signUp.values.password} onChange={signUp.handleChange} required />
            </label>
            <label className="auth-field">Confirm password
              <input type="password" name="password2" value={signUp.values.password2} onChange={signUp.handleChange} required />
            </label>
          </div>
          <button type="submit" className="red-btn auth-btn" disabled={signUp.loading}>
            {signUp.loading ? "Creating account..." : "Create account"}
          </button>
          <p className="auth-msg">{signUp.error}</p>
        </form>
      )}
    </div>
  )
}

export default AuthForm
