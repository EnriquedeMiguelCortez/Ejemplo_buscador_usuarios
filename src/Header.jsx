// =====================================================================================
//  Header.jsx  —  CABECERA DE LA PÁGINA
// =====================================================================================
//  Muestra siempre lo mismo: el logo y un mensaje de bienvenida. No usa props.
// =====================================================================================

// Componente Header
export default function Header(props){
    return (
        <div id="cabecera">
            {/* Logo: import.meta.env.BASE_URL es una variable de Vite con la ruta base de la app
                (normalmente "/"), así se encuentra la imagen "sun.webp" de la carpeta public/. */}
            <img className="logo" src={import.meta.env.BASE_URL + "sun.webp"} alt="logo de la página"/>
            <h3 className="mensaje">Bienvenido a la página de Enrique De Miguel Cortez</h3>
        </div>
    )
}
