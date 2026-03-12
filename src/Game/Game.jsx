import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react'; 
import Character from '../components/Character';
import Stone1 from '../components/Stone1';
import Stone2 from '../components/Stone2';
import Stone3 from '../components/Stone3';
import './Game.css';

const Game = () => {
  const navigate = useNavigate();
  const [time, setTime] = useState(0);
  const [stoneOrder, setStoneOrder] = useState([0, 1, 2]);
  const [characterPosition, setCharacterPosition] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const stonePositions = ['2vw', '20vw', '40vw'];

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const switchStones = setInterval(() => {
      setStoneOrder((prevOrder) => {
        const newOrder = [...prevOrder];
        const index1 = Math.floor(Math.random() * newOrder.length);
        const index2 = Math.floor(Math.random() * newOrder.length);

        [newOrder[index1], newOrder[index2]] = [newOrder[index2], newOrder[index1]];
        return newOrder;
      });
    }, 3000);

    return () => clearInterval(switchStones);
  }, []);

  useEffect(() => {
    const handleKeyPress = (e) => {
      setCharacterPosition((prev) => {
        if (e.key === 'ArrowLeft') {
          return Math.max(prev - 10, 0);
        } else if (e.key === 'ArrowRight') {
          return Math.min(prev + 10, 38);
        }
        return prev;
      });
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  useEffect(() => {
    const checkCollision = setInterval(() => {
      const characterElement = document.querySelector('.Character');
      if (!characterElement) return;

      const characterRect = characterElement.getBoundingClientRect();
      const stoneElements = document.querySelectorAll('.stone');

      stoneElements.forEach((stone) => {
        const stoneRect = stone.getBoundingClientRect();

        console.log('Character:', characterRect);
        console.log('Stone:', stoneRect);

        // Calculate the distance between the character and the stone
        const dx = (characterRect.left + characterRect.width / 2) - (stoneRect.left + stoneRect.width / 2);
        const dy = (characterRect.top + characterRect.height / 2) - (stoneRect.top + stoneRect.height / 2);
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Define a proximity threshold (e.g., 50 pixels)
        const proximityThreshold = 30;

        if (distance < proximityThreshold) {
          console.log('Collision detected! Distance:', distance);
          setGameOver(true);
        }
      });
    }, 50);

    return () => clearInterval(checkCollision);
  }, [characterPosition]);

  useEffect(() => {
    if (gameOver) {
      alert(`Game Over motherfucker :3!      You Scored: ${time}`);
      navigate('/'); 
    }
  }, [gameOver, navigate, time]);

  return (
    <div className="game-container">
      <div className='score-nav'>
        <h4>Score: {time}</h4>
        <button onClick={() => navigate('/')}>Quit</button>
      </div>

      <div className='Character' style={{ left: `${characterPosition}vw` }}>
        <Character />
      </div>
      <div className='stone-container'>
        <Stone1 className="stone" style={{ left: stonePositions[stoneOrder[0]] }} />
        <Stone2 className="stone" style={{ left: stonePositions[stoneOrder[1]] }} />
        <Stone3 className="stone" style={{ left: stonePositions[stoneOrder[2]] }} />
      </div>
    </div>
  );
};

export default Game;
