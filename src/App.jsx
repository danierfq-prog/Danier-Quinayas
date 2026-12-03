import { Routes, Route } from 'react-router'
import Encabezado from './components/Encabezado'
import Sidebar from './components/Sidebar'
import PiePagina from './components/PiePagina'
import Inicio from './pages/Inicio'
import Perfil from './pages/Perfil'
import Tecnologias from './pages/Tecnologias'
import Recursos from './pages/Recursos'
import Contacto from './pages/Contacto'
import Configuracion from './pages/Configuracion'
import NoEncontrada from './pages/NoEncontrada'
import fotoPerfil from './Images/perfil.jpg'
import './App.css'
import Calendario from './pages/Calendario'

function App() {
  const usuario = {
    nombre: 'Danier Quinayas Cordoba',
    rol: 'Aprendiz ADSO',
    foto: fotoPerfil,
  }

  return (
    <div className="layout">
      <Encabezado usuario={usuario} />
      <div className="cuerpo">
        <Sidebar />
        <main className="contenido">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/tecnologias" element={<Tecnologias />} />
            <Route path="/recursos" element={<Recursos />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/configuracion" element={<Configuracion />} />
            <Route path="*" element={<NoEncontrada />} />
            <Route path="/calendario" element={<Calendario />} />
            <Route path="*" element={<NoEncontrada />} />
          </Routes>
        </main>
      </div>
      <PiePagina />
    </div>
  )
}

export default App