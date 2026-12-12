import { Link } from 'react-router-dom'
import './Account.css'

// a signed in patient tried to open the admin pages
function NoAccess() {
  return (
    <main className="account-page">
      <section className="account-banner">
        <div>
          <span className="account-tag">Admin area</span>
          <h1>No <em>access</em></h1>
          <p>This page is only for the clinic staff. You are signed in with a patient account.</p>
        </div>
        <Link className="red-btn" to="/">Back to home</Link>
      </section>
    </main>
  )
}

export default NoAccess
