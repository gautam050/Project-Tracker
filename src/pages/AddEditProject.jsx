import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { createProject, updateProject, subscribeProject } from '../services/db'

export default function AddEditProject(){
  const { id } = useParams()
  const editId = id
  const { user } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  useEffect(()=>{
    if(editId && user){
      const unsub = subscribeProject(user.uid, editId, data => {
        if(data){
          setName(data.name || '')
          setDescription(data.description || '')
        }
      })
      return () => unsub()
    }
  },[editId, user])

  async function handleSubmit(e){
    e.preventDefault()
    try{
      if(editId){
        await updateProject(user.uid, editId, { name, description })
      }else{
        await createProject(user.uid, { name, description, createdAt: Date.now() })
      }
      navigate('/projects')
    }catch(err){
      console.error(err)
    }
  }

  return (
    <div className="form-box">
      <h2>{editId ? 'Edit Project' : 'Add Project'}</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} required />
        <label>Description</label>
        <textarea value={description} onChange={e=>setDescription(e.target.value)} />
        <button className="btn" type="submit">{editId ? 'Save' : 'Create'}</button>
      </form>
    </div>
  )
}
