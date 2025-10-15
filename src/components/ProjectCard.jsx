import React from 'react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project }){
  return (
    <div className="card">
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="card-actions">
        <Link to={`/projects/${project.id}`} className="btn small">Open</Link>
      </div>
    </div>
  )
}
