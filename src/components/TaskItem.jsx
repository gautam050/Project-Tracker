import React from 'react'
import { Link } from 'react-router-dom'

export default function TaskItem({ projectId, task }){
  return (
    <div className="task">
      <div>
        <strong>{task.title}</strong>
        <div className="muted">{task.description}</div>
      </div>
      <div className="task-actions">
        <Link to={`/projects/${projectId}/tasks/edit/${task.id}`} className="btn small">Edit</Link>
      </div>
    </div>
  )
}
