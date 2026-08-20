
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Post } from './components/Post'

// src/App.jsx

// Um componente React é essencialmente uma função que retorna JSX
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
      
      <Post
      author = "pedrin"
      vibe = "vendo o bk"
      content = "acabei de comer um hamburger"
      />
      <Post
      author = "joaozin"
      vibe = "vendo o mec"
      content = "acabei de comer um xtudo"
      />
      <Post
      author = "Gusta"
      vibe = "S"
      content = "Astd"
      />

    </main>
  );
}

export default App;
