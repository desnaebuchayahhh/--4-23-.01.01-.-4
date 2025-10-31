import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navigatsiya from './components/navigatsiya/Navigatsiya'
import Glavnaya from './pages/glavnaya/Glavnaya'
import Avtorizachiya from './components/avtorizachiya/Avtorizachiya'
import Registratsiya from './components/registratsiya/Registratsiya'
import Katalog from './components/katalog/Katalog'
import Korzina from './components/korzina/Korzina'
import LichnyKabinet from './components/lichny-kabinet/LichnyKabinet'
import Zakaz from './pages/zakaz/Zakaz'
import Otzyvy from './components/otzyvy/Otzyvy'
import Admin from './components/admin/Admin'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navigatsiya />
          <Routes>
            <Route path="/" element={<Glavnaya />} />
            <Route path="/avtorizachiya" element={<Avtorizachiya />} />
            <Route path="/registratsiya" element={<Registratsiya />} />
            <Route path="/katalog" element={<Katalog />} />
            <Route path="/korzina" element={<Korzina />} />
            <Route path="/lichny-kabinet" element={<LichnyKabinet />} />
            <Route path="/zakaz" element={<Zakaz />} />
            <Route path="/otzyvy" element={<Otzyvy />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App