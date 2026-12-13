// =====================================================================================
//  Resultados.jsx  —  LISTA DE USUARIOS ENCONTRADOS
// =====================================================================================
//  Recibe de App la prop "resultado": un array de usuarios con la forma
//    { id, firstName, lastName, email, image, ... }
//  y pinta un <li> por cada usuario dentro de una lista <ul>.
// =====================================================================================

// Componente Resultados
export default function Resultados(props){
    return (
        <div>
            {/* Lista sin orden (<ul>). id="resultados" lo usan los tests/estilos */}
            <ul id="resultados">
                {/* .map(...): método de JS que recorre cada elemento del prop resultado y
                transforma cada uno en un elemento de React
                key={item.id}: cuando renderizamos listas de elementos, React necesita una clave única (key) para identificar qué elementos han cambiado
                Aquí se usa el identificador único del usuario (item.id)
                item corresponde a cada elemento del prop resultado (cada usuario) */}
                {props.resultado.map(item=>{
                    return <li key={item.id}>
                        {/* Nombre y apellido del usuario */}
                        <p>Nombre: {item.firstName} {item.lastName}</p>
                        {/* Correo electrónico */}
                        <p>Email: {item.email}</p>
                        {/* Foto del usuario. El alt se construye uniendo texto + nombre */}
                        <p><img  src={item.image} alt={"imagen del usuario " + item.firstName}/></p>
                    </li>
                })}
            </ul>

        </div>
    )
}
