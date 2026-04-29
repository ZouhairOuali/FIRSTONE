import React from 'react';
import Hero from './components/Hero/Hero'; // T-aked men l-path
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Hna kankhelliw l-Hero howa l-wel f l-page */}
      <Hero />
      
      {/* Men be3d t9der t-zid hna: About, Menu, Galerie... */}
      <main>
        {/* Konti baghi t-zid chi haja khra teht l-Hero */}
      </main>
    </div>
  );
}

export default App;