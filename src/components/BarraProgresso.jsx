import { useState } from "react";


function BarraProgresso() {
  const [progress, setProgress] = useState(10);

  return (
    <div className="progress-container">
      <button onClick={() => setProgress(Math.min(90, progress + 10))}>
        +10%
      </button>
      <button onClick={() => setProgress(Math.max(10, progress - 10))}>
        -10%
      </button>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <p>{progress}</p>
    </div>
  );
}

export default BarraProgresso;