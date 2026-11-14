import { useState } from 'react'
import './App.css'
import Header from './Header' // Para poder renderizar el componente Header, primero hay que importarlo

function App() {
  const [query, setQuery] = useState("") // Al principio, el query empiez vacío (por eso es useState(""))
  // Lo vamos actualizando con la función setQuery, y se vuelve a actualizar la vista

  const callServer = () => { // Llamamos al servidor
    console.log("Se implementa luego")
  }

  return (
      <div>
        <Header/>
        <h2 id="buscador">Buscador de usuarios</h2>
        {/* value: es el valor que insertamos en el input
        Cuando cambia (onChange), setQuery cambia el value, que ahora valdrá el nuevo valor que hayamos insertado
        Se vuelva a renderizar la aplicación*/}
        <input type="text" id="query" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar usuario"></input>
        {/* Al pulsar el botón, se llama al servidor (todavía no está implementado) */}
        <button id="botonsearch" onClick={()=>callServer()}>Buscar</button>


      </div>
  )
}

export default App
