import Saludo from "./Saludo"
import Spersonalizado from "./Spersonalizado"
import Mlista from "./Mlista"
import Verifica_edad from "./Verifica_edad"
import Tarjeta_usuarios from "./Tarjeta_usuarios"
import Lista_usuarios from "./Lista_usuarios"
function App() {
  const usuarios = [
    { id: 1, nombre: "Alexandra", edad: 22, ciudad: "Bogotá" },
    { id: 2, nombre: "Juan", edad: 17, ciudad: "Cali" },
    { id: 3, nombre: "Dayana", edad: 19, ciudad: "Medellín" },
  ];
  function mostrarMensaje(nombre) {
    alert(`Has hecho clic en ${nombre}`);
  }

  return (
    
    <div style={{ padding: "20px" }}>
      <h1>Taller react Alexandra</h1>
      {/*ejercicio1*/}
      <h2>Saludo Basico</h2>
      <Saludo></Saludo>
      {/* EJERCICIO 2 */}
      <h2>Saludo Personalizado</h2>
      <Spersonalizado nombre= " Alexandra"></Spersonalizado>
      <Spersonalizado nombre= " Pablito"></Spersonalizado>
      <Spersonalizado nombre= " Dayana"></Spersonalizado>
      {/* EJERCICIO 3 */}
      <h3>Mostrar Lista</h3>
      <Mlista></Mlista>
      {/* EJERCICIO 4 */}
      <h2>Verificar Edades</h2>
      <div>
        <Verifica_edad nombre="Sandra" edad={22}></Verifica_edad>
      <Verifica_edad nombre="Juan" edad={17}></Verifica_edad>
      {/* EJERCICIO 5 */}
      <h2>Tarjeta Usuarios</h2>
      <div>
          <Tarjeta_usuarios nombre="Alexandra" edad={22} ciudad="Bogotá"/>
          <Tarjeta_usuarios nombre="Juan" edad={17} ciudad="Cali"/>
          {/* EJERCICIO 6 y 7 */}
      <h2>6-7. Lista de Usuarios con Click</h2>
      </div>
      <Lista_usuarios usuarios={usuarios} onUsuarioClick={mostrarMensaje}></Lista_usuarios>
      </div>

    </div>
    
  )

}




export default App
