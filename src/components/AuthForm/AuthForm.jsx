import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import useForm from '../../hooks/useForm'
import './AuthForm.css'

function AuthForm({ users, setUsers, setUser }) {
  const [tab, setTab] = useState("in")
  const navigate = useNavigate()
  // If we were sent here from the booking page, go back there after signing in
  const location = useLocation()
  const goBackTo = location.state ? location.state.from : null

  function finishSignIn(theUser) {
    setUser(theUser)
    if (goBackTo) {
      navigate(goBackTo)
    }
  }

  // Sign in form: phone + password
  const signIn = useForm(
    { phone: "", password: "" },
    async (values) => {
      // find the user with this phone AND this password
      const found = users.find((u) => u.phone === values.phone.trim() && u.password === values.password)
      if (!found) {
        throw new Error("Wrong phone number or password.")
      }
      finishSignIn(found)
      //later call the apis
    }
  )

  // Sign up form: name + phone + password twice
  const signUp = useForm(
    { name: "", phone: "", password: "", password2: "" },
    async (values) => {
      if (values.name.trim() === "" || values.phone.trim() === "") {
        throw new Error("Fill in all the fields.")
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
      //later call the apis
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
            <input name="phone" value={signIn.values.phone} onChange={signIn.handleChange} placeholder="70 123 456" required />
          </label>
          <label className="auth-field">Password
            <input type="password" name="password" value={signIn.values.password} onChange={signIn.handleChange} placeholder="Your password" required />
          </label>
          <button type="submit" className="red-btn auth-btn" disabled={signIn.loading}>
            {signIn.loading ? "Signing in..." : "Sign in"}
          </button>
          <p className="auth-msg">{signIn.error}</p>
          <p className="auth-demo">Try it: phone <b>70 123 456</b>, password <b>1234</b></p>
        </form>
      ) : (
        <form onSubmit={signUp.handleSubmit}>
          <label className="auth-field">Full name
            <input name="name" value={signUp.values.name} onChange={signUp.handleChange} placeholder="Ali Hassan" required />
          </label>
          <label className="auth-field">Phone number
            <input name="phone" value={signUp.values.phone} onChange={signUp.handleChange} placeholder="70 123 456" required />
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
