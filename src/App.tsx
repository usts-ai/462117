import React, { useEffect } from 'react';
import './App.css';
import HomePage from './pages/HomePage';

function App() {
  // Ajouter Tailwind CSS via CDN
  useEffect(() => {
    // Création de l'élément link pour le CDN Tailwind CSS
    const linkElement = document.createElement('link');
    linkElement.rel = 'stylesheet';
    linkElement.href = 'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css';
    document.head.appendChild(linkElement);

    // Nettoyage lors du démontage du composant
    return () => {
      document.head.removeChild(linkElement);
    };
  }, []);

  return (
    <div className="App">
      <HomePage />
    </div>
  );
}

export default App;
