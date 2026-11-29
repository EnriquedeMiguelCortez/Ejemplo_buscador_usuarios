// Componente Formulario
export default function Formulario(props){
    return (
        <div>
            {/* value: es el valor que insertamos en el input
            Cuando cambia (onChange), setQuery cambia el value, que ahora valdrá el nuevo valor que hayamos insertado
            Se vuelva a renderizar la aplicación*/}
            <input type="text" id="query" value={props.contenido} onChange={e=>setContenido(e.target.value)} placeholder="Buscar usuario"></input>

            {/* Al pulsar el botón, se llama al servidor*/}
            <button id="botonsearch" onClick={()=>props.callServer()}>Buscar</button>

            {/* Al pulsar el botón, se llama al servidor buscando a todos los usuarios*/}
            <button id="botonall" onClick={()=>props.callServer("all")}>Buscar Todos</button>
        </div>
    )
}