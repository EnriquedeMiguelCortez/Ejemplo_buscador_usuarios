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

  const callServer = async (param) => { // Llamamos al servidor (función asíncrona)
    console.log("Llamada al servidor")
    if (CONFIG.use_server){ // Comprueba en la configuración si hay que pedir los datos a la API externa
      // Muy importante: como conseguir los datos del servidor (de memoria)
      try{
        let queryparams; // Aquí guardaremos la parte final de la URL (query string o ruta de búsqueda)
        if(param==="all"){ // Si el modo/botón pide todos los elementos ("all"), limitamos la cantidad con num_items
          queryparams = "?limit=" + CONFIG.num_items;
        } else {
          queryparams = "/search?q=" + query; // Si no, buscamos por el texto introducido en 'query'
        }
        // Une la URL base del servidor con los parámetros y espera la respuesta HTTP
        const reponse = await fetch(`${CONFIG.server_url}${queryparams}`);
        const data = await Response.json();
        console.log(data);
        setResultado(data.users); // Ahora resultados tendrá los usuarios guardados en el servidor 
      } catch(error){
        console.log(error);
      }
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

        <button id="botonall" onClick={()=>callServer("all")}>Buscar Todos</button>

        {/* Al componente le pasamos una prop (resultado), que lo definimos con la llamada del servidor */}
        {/* Si esa prop es null (todavía no se ha pulsado el botón), sacamos el <h1>*/}
        {resultado!==null ? <Resultados resultado={resultado}/>:<h1>No hay resultados</h1>}


      </div>
  )
}

export default App
