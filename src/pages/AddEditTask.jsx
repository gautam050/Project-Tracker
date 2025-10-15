import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { createTask, updateTask, subscribeProject } from '../services/db'

export default function AddEditTask(){
  const { projectId, taskId } = useParams()
  const editId = taskId
  const { user } = useAuth()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('todo')
  const [priority, setPriority] = useState('low')

  useEffect(()=>{
    if(editId && user){
      const unsub = subscribeProject(user.uid, projectId, data => {
        const t = data && data.tasks && data.tasks[editId]
        if(t){
          setTitle(t.title || '')
          setDescription(t.description || '')
          setStatus(t.status || 'todo')
          setPriority(t.priority || 'low')
        }
      })
      return () => unsub()
    }
  },[editId, user, projectId])

  async function handleSubmit(e){
    e.preventDefault()
    try{
      if(editId){
        await updateTask(user.uid, projectId, editId, { title, description, status, priority })
      }else{
        await createTask(user.uid, projectId, { title, description, status, priority })
      }
      navigate(`/projects/${projectId}`)
    }catch(err){ console.error(err) }
  }

  return (
    <div className="form-box">
      <h2>{editId ? 'Edit Task' : 'Add Task'}</h2>
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input value={title} onChange={e=>setTitle(e.target.value)} required />
        <label>Description</label>
        <textarea value={description} onChange={e=>setDescription(e.target.value)} />
        <label>Status</label>
        <select value={status} onChange={e=>setStatus(e.target.value)}>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <label>Priority</label>
        <select value={priority} onChange={e=>setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button className="btn" type="submit">{editId ? 'Save' : 'Create'}</button>
      </form>
    </div>
  )
}
