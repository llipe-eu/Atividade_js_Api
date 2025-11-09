import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [imagemGato, setImagemGato] = useState(null);

  const [erro, setErro] = useState(null);

  const [carregando, setCarregando] = useState(false);

  const API_URL = "https://api.thecatapi.com/v1/images/search";

  const buscarImagemGato = async () => {
    setCarregando(true);
    setErro(null);       

    try {
      
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Falha ao buscar a imagem. Tente novamente.');
      }
      const data = await response.json();
      setImagemGato(data[0]);

    } catch (err) {
      setErro(err.message || 'Ocorreu um erro desconhecido.');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarImagemGato();
  }, []); 
  return (
    <div className="App">
      <header className="App-header">
        <h1>Atividade: Imagens de Gatos</h1>
        <button onClick={buscarImagemGato} disabled={carregando}>
          {carregando ? 'Carregando...' : 'Próxima imagem'}
        </button>

        <div className="imagem-container">       
          {erro && <p className="erro">{erro}</p>}

          {imagemGato && (
            <img 
              src={imagemGato.url} 
              alt="Um gato aleatório"
              width={imagemGato.width} 
              height={imagemGato.height} 
            />
          )}
        </div>
      </header>
    </div>
  );
}

export default App;
