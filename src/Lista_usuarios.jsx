import Tarjeta_usuarios from "./Tarjeta_usuarios";
function Lista_usuarios({ usuarios,onUsuarioClick }) {
  return(
    <div style={{
        display: "flex",       
        flexWrap: "wrap",       
        gap: "15px",            
        marginTop: "10px",
      }}>
      {usuarios.map((u) => (
        <Tarjeta_usuarios
          key={u.id}
          nombre={u.nombre}
          edad={u.edad}
          ciudad={u.ciudad}
           onClick={() => onUsuarioClick(u.nombre)}

        />
      ))}

    </div>
  )

}
export default Lista_usuarios;
