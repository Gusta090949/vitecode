import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App(){

  const username = "flipee";
  const currentVibe = "Explorando o React 🚀";
  const postTime = new Date().toLocaleTimeString();


  return (
    <main className="feed-container">
      <header className="feed-header">
        <h1>VibeCheck ✨</h1>
      </header>
          <p>BEm vindo a rede social onde a sua vibe importa</p>
      <article className="post-card">
        <h3>@{username}</h3>
        <p>Vibe do momento: <strong>{currentVibe}</strong></p>
        <time>Postado às: {postTime}</time>
      </article>
    </main>
  );
}

export default App;
import './App.css'
