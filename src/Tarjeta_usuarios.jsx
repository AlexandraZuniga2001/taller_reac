function Tarjeta_usuarios({ nombre,edad, ciudad,onClick}){
  return(
    <div
     onClick={onClick}
    style={{
        backgroundColor: "#5797cfff", 
        border: "2px solid #8ab6d6",
        borderRadius: "12px",
        padding: "15px",
        width: "180px",
        textAlign: "center",
        boxShadow: "2px 2px 8px rgba(0,0,0,0.2)",
        transition: "transform 0.2s",
        cursor: "pointer",
      }} 
       
      >
       <h3 style={{ color: "#005f99" }}>{nombre}</h3>
      <p>Edad: {edad}</p>
      <p>Ciudad: {ciudad}</p>

    </div>
  )

}


export default Tarjeta_usuarios;