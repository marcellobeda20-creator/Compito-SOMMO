// Importiamo 'useState' che è la memoria di React.
// Ci serve per far ricordare a React i numeri che scriviamo.
import { useState } from 'react';

function App() {
  // Qui creiamo 3 "scatole" nella memoria: il primo numero, il secondo numero e il risultato.
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [risultato, setRisultato] = useState(null);

  // Queste sono le "azioni" della calcolatrice. 
  // Usiamo Number() per assicurarci che il testo inserito venga trattato come un numero e non come una parola.
  const somma = () => setRisultato(Number(numero1) + Number(numero2));
  const sottrazione = () => setRisultato(Number(numero1) - Number(numero2));
  const moltiplicazione = () => setRisultato(Number(numero1) * Number(numero2));
  
  const divisione = () => {
    // Un piccolo controllo: non si può dividere per zero!
    if (numero2 === '0') {
      setRisultato('Errore: Impossibile dividere per zero');
    } else {
      setRisultato(Number(numero1) / Number(numero2));
    }
  };

  // Tutto quello che c'è dopo 'return' è quello che disegneremo sullo schermo.
  return (
    <div style={{ padding: '40px', fontFamily: 'Arial', textAlign: 'center' }}>
      <h1>La Mia Prima Calcolatrice</h1>

      {/* Primo campo di testo */}
      <input
        type="number"
        value={numero1}
        onChange={(evento) => setNumero1(evento.target.value)}
        placeholder="Inserisci il 1° numero"
        style={{ padding: '10px', margin: '10px' }}
      />
      
      <br />

      {/* Secondo campo di testo */}
      <input
        type="number"
        value={numero2}
        onChange={(evento) => setNumero2(evento.target.value)}
        placeholder="Inserisci il 2° numero"
        style={{ padding: '10px', margin: '10px' }}
      />

      <br /><br />

      {/* Bottoni. Quando cliccati (onClick), fanno partire l'azione corrispondente */}
      <button onClick={somma} style={{ margin: '5px', padding: '10px 20px' }}>+</button>
      <button onClick={sottrazione} style={{ margin: '5px', padding: '10px 20px' }}>-</button>
      <button onClick={moltiplicazione} style={{ margin: '5px', padding: '10px 20px' }}>*</button>
      <button onClick={divisione} style={{ margin: '5px', padding: '10px 20px' }}>/</button>

      {/* Mostriamo il risultato. Viene aggiornato automaticamente da React! */}
      <h2>Risultato: {risultato}</h2>
    </div>
  );
}

export default App;