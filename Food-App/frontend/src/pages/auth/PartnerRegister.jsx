import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const PartnerRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault()
    const businessName = e.target.businessName.value;
    const contactName = e.target.contactName.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const address = e.target.address.value;

    const response = await axios.post('http://localhost:3000/api/auth/food-partner/register',{
     name: businessName,
      contactName,
      phone,
      email,
      password,
      address
    },
    { withCredentials: true }
  )
  navigate("/food-partner/create")
}
  return (
    <div className="auth-page">
      <div className="card">
        <h2 style={{textAlign: 'center', marginBottom: 6}}>Partner sign up</h2>
        <p className="subtitle">Grow your business with our platform.</p>

        <div className="switch-row">
          <div className="links">Switch: <a href="/user/register">User</a> · <strong>Food partner</strong></div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>BUSINESS NAME</label>
            <input id='businessName' type="text" placeholder="Tasty Bites" />
          </div>

          <div className="form-grid">
            <div>
              <div className="form-row">
                <label>CONTACT NAME</label>
                <input id='contactName' type="text" placeholder="Jane Doe" />
              </div>
            </div>
            <div>
              <div className="form-row">
                <label>PHONE</label>
                <input id='phone' type="tel" placeholder="+1 555 123 4567" />
              </div>
            </div>
          </div>

          <div className="form-row">
            <label>EMAIL</label>
            <input id='email' type="email" placeholder="business@example.com" />
          </div>

          <div className="form-row">
            <label>PASSWORD</label>
            <input id='password' type="password" placeholder="Create password" />
          </div>

          <div className="form-row field-full">
            <label>ADDRESS</label>
            <textarea id='address' className="input-textarea" placeholder="123 Market Street"></textarea>
            <div className="helper-text">Full address helps customers find you faster.</div>
          </div>

          <button type="submit" className="btn-primary">Create Partner Account</button>

          <p className="muted" style={{marginTop:14, textAlign: 'center'}}>Already a partner? <a href="/food-partner/login">Sign in</a></p>
        </form>
      </div>
    </div>
  )
}

export default PartnerRegister
