import { useState } from 'react'
import './App.css'
import Header from './Header' // Para poder renderizar el componente Header, primero hay que importarlo
import Resultados from './Resultados' // Para poder renderizar el componente Header, primero hay que importarlo
import {mock1} from "./constants/users"
import CONFIG from "./config/config"

function App() {
  const [query, setQuery] = useState("") // Al principio, el query empieza vacío (por eso es useState(""))
  // Lo vamos actualizando con la función setQuery, y se vuelve a actualizar la vista
  
  const  [resultado, setResultado] = useState(null)  // Al principio el resultado es null
  // Se irá actualizando con la llamada al servidor

  const callServer = async () => { // Llamamos al servidor (función asíncrona)
    console.log("Se implementa luego")
    if (CONFIG.use_server){ // Si tenemos que cargar los datos del servidor
      // Muy importante: como conseguir los datos del servidor (de memoria)
      const reponse = await fetch(CONFIG.server_url);
      const data = await Response.json();
      console.log(data);
      setResultado(data.users); // Ahora resultados tendrá los usuarios guardados en el servidor 
    } else {
      setResultado(mock1.users) // Si no usamos el servidor, entonces usamos los datos del mock (cargamos los usuarios)
    }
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

        {/* Al componente le pasamos una prop (resultado), que lo definimos con la llamada del servidor */}
        {/* Si esa prop es null (todavía no se ha pulsado el botón), sacamos el <h1>*/}
        {resultado!==null ? <Resultados resultado={resultado}/>:<h1>No hay resultados</h1>}


      </div>
  )
}

export default App
