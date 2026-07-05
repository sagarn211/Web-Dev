import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault()
    const email = e.target.email.value;
    const password = e.target.password.value;
 
    const response = await axios.post('http://localhost:3000/api/auth/user/login',{
      email,
      password
    },
    { withCredentials: true }
  )
    navigate("/")
  }

  return (
    <div className="auth-page">
      <div className="card">
        <h2>Welcome back</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Email</label>
            <input id='email' name='email' type="email" placeholder="you@example.com" />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input id='password' name='password' type="password" placeholder="Your password" />
          </div>
          <button type="submit" className="btn-primary">Sign in</button>
          <div className="split-link">
            <a href="/user/register">Create account</a>
            <a href="/food-partner/login">Food partner? Sign in</a>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UserLogin
