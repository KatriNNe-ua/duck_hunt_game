import { useDispatch } from "react-redux";
import Score from "./Score";
import { useNavigate } from "react-router-dom";
import {initialHit } from "../../../redux/actions";

function GameOver({ restartGame }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function onRepeat() {
    dispatch(initialHit());
	restartGame()
  }

  function onGoToHome() {
    navigate("/");
  }

  return (
    <div className="game__end filter-bg">
      <div className="game__content">
        <h1 className="game__title">Game Over</h1>
        <Score />
        <div className="game__btns">
          <button className="game__btn" onClick={onRepeat}>
            Repeat
          </button>
          <button className="game__btn" onClick={onGoToHome}>
            Go to Start
          </button>
        </div>
      </div>
    </div>
  );
}

export default GameOver;
