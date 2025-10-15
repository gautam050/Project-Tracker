import React, { useRef, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login(){
  const emailRef = useRef()
  const passRef = useRef()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    try{
      setError('')
      await login(emailRef.current.value, passRef.current.value)
      navigate('/projects')
    }catch(err){
      setError('Failed to log in')
      console.error(err)
    }
  }

  return (
    <div className="auth-box">
      <h2>Log In</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input ref={emailRef} type="email" required />
        <label>Password</label>
        <input ref={passRef} type="password" required />
        <button className="btn" type="submit">Log In</button>
      </form>
      <div className="muted">Don't have an account? <Link to="/signup">Sign up</Link></div>
    </div>
  )
}
