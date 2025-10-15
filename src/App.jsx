import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProjectsList from './pages/ProjectsList'
import ProjectDetails from './pages/ProjectDetails'
import AddEditProject from './pages/AddEditProject'
import AddEditTask from './pages/AddEditTask'
import PrivateRoute from './components/PrivateRoute'

export default function App(){
  return (
    <div className="app-root">
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/projects" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route element={<PrivateRoute />}>
            <Route path="/projects" element={<ProjectsList />} />
            <Route path="/projects/add" element={<AddEditProject />} />
            <Route path="/projects/edit/:id" element={<AddEditProject />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route path="/projects/:projectId/tasks/add" element={<AddEditTask />} />
            <Route path="/projects/:projectId/tasks/edit/:taskId" element={<AddEditTask />} />
          </Route>

        </Routes>
      </main>
    </div>
  )
}
