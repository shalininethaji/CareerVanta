import {BrowserRouter, Routes, Route, Navigate, useLocation} from "react-router-dom"

import Register from "./pages/Register"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import ProtectedRoute from "./components/ProtectedRoute"
import CareerProfile from "./pages/CareerProfile"
import CareerAnalysis from "./pages/CareerAnalysis"
import SkillGap from "./pages/SkillGap"
import CareerRoadmap from "./pages/CareerRoadmap"
import Home from "./pages/Home"
import Sidebar from "./components/SideBar"
import ResumeAnalyzer from "./pages/ResumeAnalyzer"
import AICareerCoach from "./pages/AICareerCoach"

function AppContent() {
  const location = useLocation(); 
  const publicPages = ["/", "/login", "/register"]; 
  const showSidebar = !publicPages.includes(location.pathname);
  return(
    <div className="app-container"> 
    {showSidebar && <Sidebar />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><CareerProfile /></ProtectedRoute>} />
          <Route path="/career-analysis" element={<ProtectedRoute><CareerAnalysis /></ProtectedRoute>} />
          <Route path="/skill-gap" element={<ProtectedRoute><SkillGap /></ProtectedRoute>} />
          <Route path="/career-roadmap" element={<ProtectedRoute><CareerRoadmap /></ProtectedRoute>} />
          <Route path="/resume-analyzer" element={<ProtectedRoute><ResumeAnalyzer /></ProtectedRoute>} />
          <Route path="/coach" element={<ProtectedRoute><AICareerCoach /></ProtectedRoute>} />
          <Route path="/" element={< Navigate to="/login" replace />} />
        </Routes>
    </div>
  )
}

function App(){
  return(
    <BrowserRouter>
       <AppContent />
    </BrowserRouter>
  )
}

export default App
