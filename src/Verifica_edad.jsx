function Verifica_edad({nombre,edad}){
    edad >= 18
    return(
        <div>
            <h2>Edad: {edad}</h2>
            {edad >= 18 ? <p>Es mayor de edad</p> : <p>Es menor de edad</p>}
        </div>
    )
}
export default Verifica_edad;