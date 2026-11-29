import { useState } from 'react'
import './App.css'
import Header from './Header' // Para poder renderizar el componente Header, primero hay que importarlo
import Resultados from './Resultados' // Para poder renderizar el componente Header, primero hay que importarlo
import Formulario from './Formulario'
import {mock1} from "./constants/users"
import CONFIG from "./config/config"

function App() {
  const [query, setQuery] = useState("") // Al principio, el query empieza vacío (por eso es useState(""))
  // Lo vamos actualizando con la función setQuery, y se vuelve a actualizar la vista
  
  const  [resultado, setResultado] = useState(null)  // Al principio el resultado es null
  // Se irá actualizando con la llamada al servidor

  // Para el manejo de errores
  const [error, setError] = useState(null) // Al principio no hay ningún error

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
        setError(null); // Ponemos los errores a null (no hay error)
      } catch(error){
        console.log(error);
        setError({description: error.message});
      }
    } else {
      setResultado(mock1.users) // Si no usamos el servidor, entonces usamos los datos del mock (cargamos los usuarios)
    }
  }

  return (
      <div>
        <Header/>
        <h2 id="buscador">Buscador de usuarios</h2>
        
        {/* Al componente Fomrulario le pasamos 3 props: contenido (query), 
        setContenido (setQuery) y callServer (callServer) */}
        <Formulario contenido={query} setContenido={setQuery} callServer={callServer}/>
        
        {/* Si ha habido un error, mostramos el h1 con el error */}
        {error && <h1>Ha habido un error: {error.description}</h1>}

        {/* Al componente le pasamos una prop (resultado), que lo definimos con la llamada del servidor */}
        {/* Si esa prop es null (todavía no se ha pulsado el botón), sacamos el <h1>*/}
        {resultado!==null ? <Resultados resultado={resultado}/>:<h1>No hay resultados</h1>}


      </div>
  )
}

export default App
