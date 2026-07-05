import React from 'react'

const Navbar = (props) => {
  return (
    <div>
        <div className="logo">{props.logoText}</div>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact me</li>
      </ul>
    </div>
  )
}

export default Navbar
