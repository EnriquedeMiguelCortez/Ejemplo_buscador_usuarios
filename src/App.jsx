// =====================================================================================
//  App.jsx  —  COMPONENTE PRINCIPAL DEL BUSCADOR DE USUARIOS
// =====================================================================================
//  Qué hace la app:
//    - El usuario escribe un nombre en el Formulario y pulsa "Buscar"
//      -> se piden al servidor (DummyJSON) los usuarios que coinciden.
//    - O pulsa "Buscar Todos" -> se piden los N primeros usuarios.
//    - Los usuarios recibidos se muestran en el componente Resultados.
//    - Si config.use_server es false, en vez de llamar al servidor se usan datos mock locales.
//
//  Reparto de responsabilidades:
//        App  (estado: query, resultado, error  +  función callServer)
//         ├── Header      (cabecera fija)
//         ├── Formulario  <- recibe query, setQuery y callServer
//         └── Resultados  <- recibe la lista de usuarios encontrados
// =====================================================================================

import { useState } from 'react' 
import './App.css'               
import Header from './Header' 
import Resultados from './Resultados' 
import Formulario from './Formulario' 
import {mock1} from "./constants/users" // Datos de ejemplo (mock) para trabajar sin servidor
import CONFIG from "./config/config"    // Configuración: URL del servidor, nº de usuarios, usar servidor o no

function App() {
  // Corresponde a la búsqueda que estamos haciendo
  const [query, setQuery] = useState("") // Al principio, el query empieza vacío (por eso es useState(""))
  // Lo vamos actualizando con la función setQuery, y se vuelve a actualizar la vista

  const  [resultado, setResultado] = useState(null)  // Al principio el resultado es null
  // Se irá actualizando con la llamada al servidor

  // Para el manejo de errores
  const [error, setError] = useState(null) // Al principio no hay ningún error

  // ---------------------------------------------------------------------------------
  //  callServer: pide los usuarios (al servidor o al mock) y los guarda en "resultado".
  //  - Si param === "all" -> pide todos (limitados a CONFIG.num_items).
  //  - Si no              -> busca por el texto que haya en "query".
  //  "async" permite usar "await" dentro para esperar a que el servidor responda.
  // ---------------------------------------------------------------------------------
  const callServer = async (param) => { // Llamamos al servidor (función asíncrona)
    console.log("Llamada al servidor") // Mensaje de depuración en la consola 
    if (CONFIG.use_server){ // Comprueba en la configuración si hay que pedir los datos a la API externa
      // Muy importante: como conseguir los datos del servidor (de memoria)
      try{
        let queryparams; // Aquí guardaremos la parte final de la URL (query string o ruta de búsqueda)
        if(param==="all"){ // Si el modo/botón pide todos los elementos ("all"), limitamos la cantidad con num_items
          queryparams = "?limit=" + CONFIG.num_items;      // -> https://dummyjson.com/users?limit=30
        } else {
          queryparams = "/search?q=" + query; // Si no, buscamos por el texto introducido en 'query'
                                              // -> https://dummyjson.com/users/search?q=emily
        }
        // Une la URL base del servidor con los parámetros y espera la respuesta HTTP
        const response = await fetch(`${CONFIG.server_url}${queryparams}`);
        // Convertimos la respuesta (texto JSON) en un objeto JavaScript.
        const data = await response.json();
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

  // Lo que se pinta en pantalla
  return (
      <div>
        <Header/>
        <h2 id="buscador">Buscador de usuarios</h2>

        {/* Al componente Fomrulario le pasamos 3 props: contenido (query),
        setContenido (setQuery) y callServer (callServer) */}
        <Formulario contenido={query} setContenido={setQuery} callServer={callServer}/>

        {/* Si ha habido un error, mostramos el h1 con el error */}
        {/* "error && ..." -> si error es null no se pinta nada; si tiene valor, se pinta el h1 */}
        {error && <h1>Ha habido un error: {error.description}</h1>}

        {/* Al componente le pasamos una prop (resultado), que lo definimos con la llamada del servidor */}
        {/* Si esa prop es null (todavía no se ha pulsado el botón), sacamos el <h1>*/}
        {/* Operador ternario:  condición ? (si true) : (si false) */}
        {resultado==null ? <h1>No hay resultados</h1>:<Resultados resultado={resultado}/>}


      </div>
  )
}

export default App
