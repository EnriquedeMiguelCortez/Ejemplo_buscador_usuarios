// =====================================================================================
//  Formulario.jsx  —  CAJA DE BÚSQUEDA Y BOTONES
// =====================================================================================
//  Recibe de App (por props):
//    - contenido:    el texto que hay que mostrar en el input (es el estado "query" de App)
//    - setContenido: la función para cambiar ese texto (es "setQuery" de App)
//    - callServer:   la función que pide los usuarios al servidor
//  El estado vive en App; el Formulario solo lo muestra y avisa cuando cambia.
// =====================================================================================

export default function Formulario(props){
    return (
        <div>
            {/* value: es el valor que insertamos en el input. Vale lo que valga el query
            Cuando cambia (onChange), setQuery cambia el value, que ahora valdrá el nuevo valor que hayamos insertado
            Se vuelva a renderizar la aplicación*/}
            <input type="text" id="query" value={props.contenido} onChange={e=>props.setContenido(e.target.value)} placeholder="Buscar"></input>

            {/* Al pulsar el botón, se llama al servidor*/}
            {/* Sin argumento -> callServer busca por el texto de "query" */}
            <button id="botonsearch" onClick={()=>props.callServer()}>Buscar</button>

            {/* Al pulsar el botón, se llama al servidor buscando a todos los usuarios*/}
            {/* Con "all" -> callServer pide todos los usuarios (limitados a num_items) */}
            <button id="botonall" onClick={()=>props.callServer("all")}>Buscar Todos</button>
        </div>
    )
}
