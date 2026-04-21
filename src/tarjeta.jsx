function tarjeta ({nombre, carrera, edad, imagen}) {
  const mensaje = edad >= 18 ? "Eres mayorcito" : "Tas peque";

  return (
    <div className='tarjeta'>
    <h1>Perfil</h1>

    <img 
        src={imagen} 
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
  );
}

export default tarjeta;