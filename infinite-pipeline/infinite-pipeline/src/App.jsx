import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import SignUp from './pages/SignUp.jsx'
import ClientDashboard from './pages/ClientDashboard.jsx'
import DeveloperDashboard from './pages/DeveloperDashboard.jsx'
import DevOpsDashboard from './pages/DevOpsDashboard.jsx'
import Docker from './pages/Docker.jsx'
import Git from './pages/Git.jsx'
import GitHub from './pages/GitHub.jsx'
import Jenkins from './pages/Jenkins.jsx'
import JUnit from './pages/JUnit.jsx'
import Puppet from './pages/Puppet.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/client-dashboard" element={<ClientDashboard />} />
        <Route path="/developer-dashboard" element={<DeveloperDashboard />} />
        <Route path="/devops-dashboard" element={<DevOpsDashboard />} />
        <Route path="/docker" element={<Docker />} />
        <Route path="/git" element={<Git />} />
        <Route path="/github" element={<GitHub />} />
        <Route path="/jenkins" element={<Jenkins />} />
        <Route path="/junit" element={<JUnit />} />
        <Route path="/puppet" element={<Puppet />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
