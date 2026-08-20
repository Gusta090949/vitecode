import { useState } from "react";

export function Post(props) {
  const [likes, setLikes] = useState(0);
  const [curtido, setCurtido] = useState(false);

  function handleLikes() {
    if (curtido) {
      setLikes(likes - 1);
      setCurtido(false);
    } else {
      setLikes(likes + 1);
      setCurtido(true);
    }
  }

  return (
    <article className="post-card">
      <header>
        <strong>@{props.author}</strong>
        <span> sent a vibe: {props.vibe}</span>
      </header>

      <p>{props.content}</p>

      <footer>
        <button className="botao" onClick={handleLikes}>
          {curtido ? "Curtido" : "Curtir"} Vibe ({likes})
        </button>
      </footer>
    </article>
  );
}