// src/App.jsx
import { useState } from 'react'
import Navbar from './components/Navbar'
import EncodePage from './pages/EncodePage'
import DecodePage from './pages/DecodePage'
import './index.css'

function App() {
  const [activeTab, setActiveTab] = useState('encode')

  return (
    <div className="min-h-screen bg-gradient-to-br from-darkBg to-[#0f001e] text-cyberGreen font-mono">
      {/* Matrix rain overlay - reduced opacity and moved behind content */}
      <div className="fixed inset-0 opacity-5 pointer-events-none z-0">
        <div className="matrix-bg"></div>
      </div>
      
      {/* Fixed Navbar at top */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      
      {/* Main content area with proper spacing for navbar */}
      <main className="relative z-10 pt-20"> {/* Added padding-top for navbar */}
        <div className="container mx-auto px-4 py-8 min-h-[calc(100vh-80px)] flex items-center justify-center">
          {activeTab === 'encode' ? <EncodePage /> : <DecodePage />}
        </div>
      </main>
    </div>
  )
}

export default App