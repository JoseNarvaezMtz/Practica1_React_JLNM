import { useState } from 'react';
import  "./App.css";

function App() {
  const nombre = "Jose Luis Narvaez Martinez";
  const carrera = "Ingenieria en Sistemas Computacionales";
  const edad = 20;
  const mensaje = edad >= 18 ? "Eres mayorcito" : "Tas peque";

  return (
    <div className="contenedor">
      <div className='tarjeta'>
        <h1>Mi perfil</h1>

        <img 
          src="/images/Ich.jpeg" 
          alt="Mi foto"
          className='imagen'
        />
        <p>
          <strong>Nombre:</strong> {nombre}
        </p>
        <p>
          <strong>Carrera:</strong> {carrera}
        </p>
        <p>
          <strong>Edad:</strong> {edad}
        </p>
        <p>
          {mensaje}
        </p>
      </div>
    </div>
  );
}

export default App
