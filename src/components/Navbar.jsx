import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar(){
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout(){
    try{
      await logout()
      navigate('/login')
    }catch(err){
      console.error(err)
    }
  }

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/projects" className="brand">ProjectTracker</Link>
      </div>
      <div className="nav-right">
        {user ? (
          <>
            <span className="nav-user">{user.email}</span>
            <button onClick={handleLogout} className="btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn">Login</Link>
            <Link to="/signup" className="btn outline">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  )
}
