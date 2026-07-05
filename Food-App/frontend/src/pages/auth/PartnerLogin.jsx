import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'  

const PartnerLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault()
    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post('http://localhost:3000/api/auth/food-partner/login',{
      email,
      password
    },
    { withCredentials: true }
  )
  navigate("/food-partner/create")
}

  return (
    <div className="auth-page">
      <div className="card">
        <h2>Partner sign in</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Contact email</label>
            <input id='email' type="email" placeholder="contact@shop.com" />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input id='password' type="password" placeholder="Your password" />
          </div>
          <button type="submit" className="btn-primary">Sign in</button>
          <div className="split-link">
            <a href="/food-partner/register">Create partner account</a>
            <a href="/user/login">User? Sign in</a>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PartnerLogin
