import { ref, push, set, onValue, update, remove } from 'firebase/database'
import { db } from '../firebase'


export function createProject(uid, project){
  const projectsRef = ref(db, `users/${uid}/projects`)
  const newRef = push(projectsRef)
  return set(newRef, { ...project, id: newRef.key })
}

export function updateProject(uid, projectId, updates){
  const projectRef = ref(db, `users/${uid}/projects/${projectId}`)
  return update(projectRef, updates)
}

export function deleteProject(uid, projectId){
  const projectRef = ref(db, `users/${uid}/projects/${projectId}`)
  return remove(projectRef)
}

export function subscribeProjects(uid, cb){
  const projectsRef = ref(db, `users/${uid}/projects`)
  return onValue(projectsRef, snapshot => {
    const val = snapshot.val() || {}
    const arr = Object.values(val)
    cb(arr)
  })
}

export function subscribeProject(uid, projectId, cb){
  const projectRef = ref(db, `users/${uid}/projects/${projectId}`)
  return onValue(projectRef, snapshot => {
    cb(snapshot.val())
  })
}

export function createTask(uid, projectId, task){
  const tasksRef = ref(db, `users/${uid}/projects/${projectId}/tasks`)
  const newRef = push(tasksRef)
  return set(newRef, { ...task, id: newRef.key })
}

export function updateTask(uid, projectId, taskId, updates){
  const taskRef = ref(db, `users/${uid}/projects/${projectId}/tasks/${taskId}`)
  return update(taskRef, updates)
}

export function deleteTask(uid, projectId, taskId){
  const taskRef = ref(db, `users/${uid}/projects/${projectId}/tasks/${taskId}`)
  return remove(taskRef)
}
