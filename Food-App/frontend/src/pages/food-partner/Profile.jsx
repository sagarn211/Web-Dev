import React, { useState, useEffect } from 'react'
import './profile.css'
import { useParams } from 'react-router-dom'
import axios from 'axios'    

const Profile = () => {
const { id } = useParams()
const [profile, setProfile] = useState(null)
const [videos, setvideos] = useState([])


useEffect(() => {
  axios.get(`http://localhost:3000/api/food-partner/${id}`, {withCredentials: true})
  .then(response => {
    setProfile(response.data.foodPartner)
    setvideos(response.data.foodPartner.foodItems)
  })
}, [id])

  return (
    <div className="partner-profile">
      <div className="profile-card">
        <div className="top">
          <div className="avatar" >
            <img style={{objectFit:"cover" ,width:"100%" ,height:"100%"}} src="https://images.unsplash.com/photo-1769118485040-5ecb4ba97f92?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
          </div>
          <div className="info">
            <div className="pills">
              <div className="pill">{profile?.name}</div>
              <div className="pill small">{profile?.address}</div>
            </div>
          </div>
        </div>

        <div className="stats">
          <div className="stat">
            <div className="label">Total Meals</div>
            <div className="value">{profile?.totalMeals}</div>
          </div>
          <div className="stat">
            <div className="label">Customer Served</div>
            <div className="value">{profile?.customerServed}</div>
          </div>
        </div>

        <div className="divider" />

        <div className="video-grid">
          {videos.map((v, idx) => (
            <div key={v._id ?? v.id ?? idx} className="video-tile">
                <video 
                style={{objectFit:"cover", width:"100%" ,height:"100%"}}
                src={v.video} muted></video>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Profile
