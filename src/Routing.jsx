import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import JobList from './components/JobList'
import CreateJob from './components/CreateJob'
import PrivateRoute from './components/PrivateRoute'

const Routing = () => {
  return (
    <div>
        {/* <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/jobs" element={<JobList />} />
            <Route path="/create-job" element={<CreateJob/>}/>
            </Routes> */}
        <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/jobs" element={<JobList />} />

      {/* Protected Routes */}
      <Route path="/create-job" element={<PrivateRoute><CreateJob /></PrivateRoute>} />
            
      <Route path="*" element={<Navigate to="/jobs" replace />} />
    </Routes>
    </div>
  )
}

export default Routing