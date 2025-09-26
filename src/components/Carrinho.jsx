import React, { useState } from "react";

function Carrinho() {

    const [count, setCount] = useState(0)
      const [valor, setValor] = useState("");

      function valorCarrinho(event) {
    setValor(event.target.value);
      }

    return(
        <>
        <p>QUANTIDADE</p>
         <button onClick={() => setCount((count) => count + 1)}>
         {count}
        </button>
        
         <p>VALOR</p>
      <input type="number" value={valor} onChange={valorCarrinho} placeholder="Valor" min="0" max="100000" step="50.0" />


        </>
    )
}

export default Carrinho;