import { useState } from "react";

function Likes(event) {
  const [like, setLike] = useState(0);
  const [deslike, setDeslike] = useState(0);


  return (
  <div>
    <p>Like ou Deslike?</p>
    <button onClick={() => setLike((like) => like + 1)}>Curtir {like}</button>
    <button onClick={() => setDeslike((deslike) => deslike + 1)}>
      Não Curtir {deslike}
    </button>
    
  </div>
);
}


export default Likes;