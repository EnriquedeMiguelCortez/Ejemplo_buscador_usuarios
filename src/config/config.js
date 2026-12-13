// =====================================================================================
//  config.js  —  CONFIGURACIÓN DEL BUSCADOR DE USUARIOS
// =====================================================================================
//  Valores que la app lee en lugar de tenerlos escritos dentro del código.
//  Así se pueden cambiar sin tocar los componentes.
// =====================================================================================
const CONFIG = {
  server_url: "https://dummyjson.com/users", // URL base de la API de usuarios (DummyJSON)
  num_items: 30,       // Cuántos usuarios pedir con "Buscar Todos" (se envía como ?limit=30)
  use_server: true,    // true = llamar al servidor real; false = usar los datos mock de constants/users.js
  loading_timeout_ms: 300 // Retardo en ms (no se usa en esta app; viene de la plantilla)
}

// Se exporta para poder hacer: import CONFIG from "./config/config"
export default CONFIG;
