import { useSelector } from "react-redux";
import DuckItem from "./components/DuckItem";
import { useEffect, useState } from "react";
import Score from "./components/Score";
import GameOver from "./components/GameOver";


function Game() {
  const [count, setCount] = useState(0);
  const [isGame, setIsGame] = useState(true);
  const [gameId, setGameId] = useState(0);

  const number = useSelector((state) => state.numberRounds);
 
  useEffect(() => {
    let timerId;
    if (count === number - 1) {
      timerId = setTimeout(() => {
        setIsGame(false);
      }, 3000);
    }
    return () => clearTimeout(timerId);
  }, [number, count, gameId]);

  useEffect(() => {
    let intervalId = setInterval(() => {
      setCount((prev) => {
        if (prev === number - 1) {
          clearInterval(intervalId);
          return prev;
        }

        return prev + 1;
      });
    }, 5000);
    return () => clearInterval(intervalId);
  }, [number, gameId]);

  const restartGame = () => {
    setCount(0);
    setIsGame(true);
    setGameId((prev) => prev + 1);
  };

  return (
    <section className="game">
      {isGame && (
        <div className="game__block">
          <div className="game__field">
            {Array.from({ length: number }).map((_, index) => {
              if (index <= count)
                return (
                  <DuckItem key={index}  />
                );
            })}
          </div>
          <Score position={true} />
        </div>
      )}
      {!isGame && <GameOver restartGame={restartGame} />}
    </section>
  );
}

export default Game;
