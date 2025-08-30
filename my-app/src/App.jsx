import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './nav.jsx'
export default function App() {
 return (
    <div>
      <Navbar />
      <h1 className=" text-4xl font-bold text-center mt-10 text-white -950">
        Bienvenido a mi APP 
      </h1>
      <h3 className=" text-2xl font-bold text-center mt-10 text-white-600">Aqui inicia tu contenido principal</h3>
    </div>
 )
} 