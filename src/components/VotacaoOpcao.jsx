import { useState } from "react";

function VotacaoOpcao() {
    const [count, setCount] = useState(0)
    const [count1, setCount1] = useState(0)
    const [count2, setCount2] = useState(0)

    return(
        <>
                <p>Temer</p>
         <button onClick={() => setCount((count) => count + 1)}>
         {count}
        </button>

                <p>Dilma</p>
         <button onClick={() => setCount1((count1) => count1 + 1)}>
         {count1}
        </button>

                <p>Taffe</p>
         <button onClick={() => setCount2((count2) => count2 + 1)}>
         {count2}
        </button>
        

        </>
    )

}

export default VotacaoOpcao;