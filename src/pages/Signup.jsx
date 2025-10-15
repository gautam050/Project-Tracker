import React, { useRef, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Signup(){
  const emailRef = useRef()
  const passRef = useRef()
  const passConfirmRef = useRef()
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    if(passRef.current.value !== passConfirmRef.current.value){
      return setError('Passwords do not match')
    }
    try{
      setError('')
      await signup(emailRef.current.value, passRef.current.value)
      navigate('/projects')
    }catch(err){
      setError('Failed to create account')
      console.error(err)
    }
  }

  return (
    <div className="auth-box">
      <h2>Sign Up</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input ref={emailRef} type="email" required />
        <label>Password</label>
        <input ref={passRef} type="password" required />
        <label>Confirm Password</label>
        <input ref={passConfirmRef} type="password" required />
        <button className="btn" type="submit">Sign Up</button>
      </form>
      <div className="muted">Already have an account? <Link to="/login">Log in</Link></div>
    </div>
  )
}
