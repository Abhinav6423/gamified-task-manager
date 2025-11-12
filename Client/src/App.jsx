import React from 'react'
import Dashboard from './pages/Dashboard'
import Taskcreate from './pages/Taskcreate'
import { Routes, Route } from 'react-router-dom'
import TaskAnalysis from './pages/TaskAnalysis'
import TaskView from './pages/TaskView'
import Signup from './pages/Signup'
import Login from './pages/Login'
import FlashMessage from './components/FlashMessage'
const App = () => {
  return (
    <div>
      <FlashMessage />
      <Routes>
        <Route path="/profile" element={<Dashboard />} />
        <Route path="/createTask" element={<Taskcreate />} />
        <Route path="/taskAnalysis" element={<TaskAnalysis />} />
        <Route path='/taskview' element={<TaskView />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/' element={<Login />} />
      </Routes>
    </div>
  )
}

export default App





