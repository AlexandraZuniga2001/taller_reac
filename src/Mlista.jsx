function Mlista(){
    const nombres =["Sandra","Juan","David","Yuliana"]
    return(
        <div>
            Lista De Nombres
            {nombres.map((nombre, index)=>(
                <li >{nombre}</li>

            ))}


        </div>
    )

}
export default Mlista;