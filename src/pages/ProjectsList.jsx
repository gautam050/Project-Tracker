import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { subscribeProjects, deleteProject } from '../services/db'
import ProjectCard from '../components/ProjectCard'

export default function ProjectsList(){
  const { user } = useAuth()
  const [projects, setProjects] = useState([])

  useEffect(()=>{
    if(!user) return
    const unsub = subscribeProjects(user.uid, setProjects)
    return () => unsub()
  },[user])

  async function handleDelete(id){
    if(!confirm('Delete project?')) return
    try{
      await deleteProject(user.uid, id)
    }catch(err){
      console.error(err)
    }
  }

  return (
    <div>
      <div className="list-header">
        <h2>Your Projects</h2>
        <Link to="/projects/add" className="btn">Add Project</Link>
      </div>

      <div className="grid">
        {projects.length === 0 && <div className="muted">No projects yet.</div>}
        {projects.map(p => (
          <div key={p.id} className="card-wrap">
            <ProjectCard project={p} />
            <div className="card-footer">
              <Link to={`/projects/edit/${p.id}`} className="btn small outline">Edit</Link>
              <button onClick={() => handleDelete(p.id)} className="btn small danger">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
