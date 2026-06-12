import { useSelector } from "react-redux";

function Score({ position }) {
  const number = useSelector((state) => state.numberRounds);
  const hit = useSelector((state) => state.hit);
  return (
    <div
      className={
        position ? "game__result game__result--position " : "game__result"
      }
    >
      <div className="game__item">{hit}</div>/
      <div className="game__item">{number}</div>
    </div>
  );
}

export default Score;
