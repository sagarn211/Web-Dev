import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserRegister = () => {

  const navigate = useNavigate();

const handleSubmit = async (e) => {
  e.preventDefault()
  const fullName = e.target.fullName.value;
  const email = e.target.email.value;
  const password = e.target.password.value;

    const response = await axios.post('http://localhost:3000/api/auth/user/register',{
      fullName,
      email,
      password
    },
    { withCredentials: true }
  )

    console.log('Registration success:', response.data)
    navigate("/")
}

  return (
    <div className="auth-page">
      <div className="card">
        <h2>Create user account</h2>
        <form onSubmit={handleSubmit}> 
          <div className="form-row">
            <label>Full name</label>
            <input id='fullName' name='fullName' type="text" placeholder="Jane Doe" />
          </div>
          <div className="form-row">
            <label>Email</label>
            <input id='email' name='email' type="email" placeholder="you@example.com" />
          </div>
          <div className="form-row">
            <label>Password</label>
            <input id='password' name='password' type="password" placeholder="Create a password" />
          </div>
          <button type="submit" className="btn-primary">Register</button>
          <p className="muted">Already have an account? <a href="/user/login">Sign in</a></p>
          <div style={{display:'flex',justifyContent:'center',gap:12,marginTop:10,fontSize:13}}>
            <span style={{color:'var(--muted)'}}>Or</span>
            <a href="/food-partner/register">Register as food partner</a>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UserRegister
