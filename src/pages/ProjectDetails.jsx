import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { subscribeProject, createTask, deleteTask, updateTask } from '../services/db'
import TaskItem from '../components/TaskItem'

export default function ProjectDetails(){
  const { id } = useParams()
  const projectId = id
  const { user } = useAuth()
  const [project, setProject] = useState(null)

  useEffect(()=>{
    if(!user) return
    const unsub = subscribeProject(user.uid, projectId, data => {
      setProject(data)
    })
    return () => unsub()
  },[user, projectId])

  async function handleAddTask(){
    const title = prompt('Task title')
    if(!title) return
    try{
      await createTask(user.uid, projectId, { title, description: '', status: 'todo', priority: 'low' })
    }catch(err){ console.error(err) }
  }

  async function handleDeleteTask(taskId){
    if(!confirm('Delete task?')) return
    try{
      await deleteTask(user.uid, projectId, taskId)
    }catch(err){ console.error(err) }
  }

  async function toggleComplete(task){
    try{
      await updateTask(user.uid, projectId, task.id, { status: task.status === 'done' ? 'todo' : 'done' })
    }catch(err){ console.error(err) }
  }

  if(!project) return <div>Loading...</div>

  const tasks = project.tasks ? Object.values(project.tasks) : []

  return (
    <div>
      <div className="list-header">
        <h2>{project.name}</h2>
        <div>
          <Link to={`/projects/edit/${project.id}`} className="btn small outline">Edit Project</Link>
          <button onClick={handleAddTask} className="btn">Add Task</button>
        </div>
      </div>

      <p className="muted">{project.description}</p>

      <div className="tasks">
        {tasks.length === 0 && <div className="muted">No tasks yet.</div>}
        {tasks.map(t => (
          <div key={t.id} className="task-row">
            <label>
              <input type="checkbox" checked={t.status === 'done'} onChange={() => toggleComplete(t)} />
              <span className={t.status === 'done' ? 'done' : ''}>{t.title}</span>
            </label>
            <div>
              <Link to={`/projects/${projectId}/tasks/edit/${t.id}`} className="btn small outline">Edit</Link>
              <button onClick={() => handleDeleteTask(t.id)} className="btn small danger">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
