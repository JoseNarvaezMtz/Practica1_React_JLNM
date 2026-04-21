import { useState } from 'react';
import  "./App.css";
import Tarjeta from './tarjeta';

function App() {
  const personas = [
    {
      nombre: "Jose Luis Narvaez Martinez",
      carrera: "Ingenieria en Sistemas Computacionales",
      edad: 20,
      imagen: "/images/Ich.jpeg"
    },
    {
      nombre: "Yanely Jimenez Ramos",
      carrera: "Diseño Grafico",
      edad: 20,
      imagen: "/images/Yane.jpeg"
    },
    {
      nombre: "Julian Emmanuel Hernandez",
      carrera: "Ingenieria en Sistemas Computacionales",
      edad: 20,
      imagen: "/images/Julian.jpg"
    },
    {
      nombre: "Misiso",
      carrera: "Ingenieria en gato tarugo",
      edad: 0,
      imagen: "/images/Misiso.jpeg"
    }
  ];

  return (
    <div className='contenedor'>
      {
        personas.map((persona, index) => (
          <Tarjeta
            key={index}
            nombre={persona.nombre}
            carrera={persona.carrera}
            edad={persona.edad}
            imagen={persona.imagen}
          />
        ))
      }
    </div>
  );
}

export default App
