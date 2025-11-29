import React from 'react'
import "./Header.css";



function Header() {
  return (
    <div className="navbar">
      <img src="/logo.png" alt="logo" />

      <ul>
        <li>Login</li>
        <li>Sign up</li>
        <li>Home</li>
        <li>Log Workout</li>
        <li>Workout History</li>
      </ul>
</div>

  )
}

export default Header
