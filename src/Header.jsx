// Componente Header
export default function Header(props){
    return (
        <div id="cabecera">
            <img className="logo" src={import.meta.env.BASE_URL + "sun.webp"} alt="logo de la página"/>
            <h3 className="mensaaje">Bienvenido a la página de Enrique De Miguel Cortez</h3>
        </div>
    )
}