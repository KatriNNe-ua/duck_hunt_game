import InputNumber from "./components/InputNumber";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { enableSound, initial } from "../../redux/actions";
import { useNavigate } from "react-router-dom";
import { Howler } from "howler";


function StartPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(initial());
  }, [dispatch]);

  const handleStart = async() => {
	  if (Howler.ctx) {
      await Howler.ctx.resume();
    }
    dispatch(enableSound());
    navigate("/game");
  };

  return (
    <section className="start filter-bg ">
      <div className="start__block">
        <InputNumber />
        <button onClick={handleStart} className="start__btn">
          Start Game
        </button>
      </div>
    </section>
  );
}

export default StartPage;
