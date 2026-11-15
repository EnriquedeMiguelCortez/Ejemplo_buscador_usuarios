// Componente Resultados
export default function Resultados(props){
    return (
        <div>
            <ul id="resultados">
                {/* .map(...): método de JS que recorre cada elemento del prop resultado y 
                transforma cada uno en un elemento de React
                key={item.id}: cuando renderizamos listas de elementos, React necesita una clave única (key) para identificar qué elementos han cambiado
                Aquí se usa el identificador único del usuario (item.id)
                item corresponde a cada elemento del prop resultado (cada usuario) */}
                {props.resultado.map(item=>{
                    return <li key={item.id}>
                        <p>Nombre: {item.firstName} {item.lastName}</p>
                        <p>Email: {item.email}</p>
                        <p><img  src={item.image} alt={"imagen del usuario " + item.firstName}/></p>
                    </li>
                })}
            </ul>

        </div>
    )
}