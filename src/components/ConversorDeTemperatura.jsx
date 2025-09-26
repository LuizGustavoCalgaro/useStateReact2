import { useState } from "react";


function ConversorDeTemperatura() {

    const [celsius, setCelsius] = useState(0)
const convert = (celsius * 9/5) + 32
   
    return (
        <div className="convert-container">
            <div className="convert-content"> 
            <input onChange={(e) => setCelsius(e.target.value)} placeholder="Digite os Celsius"/>
            <p>Convertendo para Fahrenheit: {convert}</p>
            </div>
        </div>
    )
}

export default ConversorDeTemperatura;