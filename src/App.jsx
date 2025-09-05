import React from 'react'
import Login from './components/Login'
import Register from './components/Register'
import JobList from './components/JobList'
import Routing from './Routing'
import NavBar from './components/NavBar'

const App = () => {
  return (
    <>
      <NavBar/>
      <Routing/>
    </>
  )
}

export default App