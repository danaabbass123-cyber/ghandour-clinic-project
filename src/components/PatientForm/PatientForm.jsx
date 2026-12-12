import './PatientForm.css'

function PatientForm({ name, phone, setName, setPhone }) {
  return (
    <div className="patient-form">
      <label>
        Full name
        <input type="text" placeholder="e.g. Ali Hassan" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Phone number
        <input type="tel" placeholder="e.g. +96176123456" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </label>
    </div>
  )
}

export default PatientForm
