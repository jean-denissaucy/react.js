
import './App.css';
import { useState, useEffect } from 'react';
import Button from './components/button/Button';
import Navbar from './components/navbar/Navbar';

const emojis = ['🍎', '🍌', '🍇', '🍊', '🍓', '🍉', '🍒', '🍑'];

function App() {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem('bestScore');
    return saved ? parseInt(saved) : null;
  });

  // Initialiser le jeu
  useEffect(() => {
    initializeGame();
  }, []);

  // Vérifier les cartes retournées
  useEffect(() => {
    if (flippedCards.length === 2) {
      setMoves(moves + 1);
      const [first, second] = flippedCards;

      if (cards[first] === cards[second]) {


        // carte trouvé
        setMatchedCards([...matchedCards, first, second]);
        setFlippedCards([]);
      } else {


        // Pas de carte, retourner les cartes après un délai
        setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
      }
    }
  }, [flippedCards]);

  // Vérifier si le jeu est gagné
  useEffect(() => {
    if (matchedCards.length === cards.length && cards.length > 0) {
      setGameWon(true);
      // Mettre à jour le meilleur score
      if (bestScore === null || moves < bestScore) {
        setBestScore(moves);
        localStorage.setItem('bestScore', moves.toString());
      }
    }
  }, [matchedCards]);

  const initializeGame = () => {


    // Créer les paires de cartes
    const shuffledCards = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji }));

    setCards(shuffledCards.map(card => card.emoji));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setGameWon(false);
  };

  const handleCardClick = (index) => {


    // Ne rien faire si la carte est déjà retournée ou appariée
    if (flippedCards.includes(index) || matchedCards.includes(index) || flippedCards.length === 2) {
      return;
    }

    setFlippedCards([...flippedCards, index]);
  };

  return (
    <>
      <Navbar bestScore={bestScore} />
      <div className="App">
        <h1>Jeu de Memory</h1>
        <div className="game-info">
          <p>Coups: {moves}</p>
          {gameWon && <p className="win-message">Félicitations ! Vous avez gagné en {moves} coups !</p>}
        </div>

        <div className="game-board">
          {cards.map((emoji, index) => (
            <Button
              key={index}
              emoji={emoji}
              isFlipped={flippedCards.includes(index) || matchedCards.includes(index)}
              isMatched={matchedCards.includes(index)}
              onClick={() => handleCardClick(index)}
            />
          ))}
        </div>

        <button className="reset-button" onClick={initializeGame}>
          Nouvelle Partie
        </button>
      </div>
    </>
  );
}

export default App;
