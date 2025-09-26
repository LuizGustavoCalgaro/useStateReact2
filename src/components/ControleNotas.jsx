import { useState } from "react";

function ControleNotas() {
  const [nome, setNome] = useState("");
  const [nota, setNota] = useState("");


  function nomeAluno(event) {
    setNome(event.target.value);
  }


  function notaAluno(event) {
    setNota(event.target.value);
  }


  let resultado = "";
  const valorNota = parseFloat(nota);
  if (nome && nota !== "") {
    resultado = valorNota >= 7 ? "Aprovado" : "Reprovado";
  }

  return (
    <div>
      <p>Informe o nome do aluno:</p>
      <input type="text" value={nome} onChange={nomeAluno} placeholder="Nome do aluno" />

      <p>Informe a nota do aluno:</p>
      <input type="number" value={nota} onChange={notaAluno} placeholder="Nota" min="0" max="10" step="0.1" />

      {nome && nota !== "" && (
        <div style={{ marginTop: "16px" }}>
          <strong>{nome}:</strong> {resultado}
        </div>
      )}
    </div>
  );
}

export default ControleNotas;