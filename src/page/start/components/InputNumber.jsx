import { useState } from "react";
import { useDispatch } from "react-redux";
import { numberRounds } from "../../../redux/actions";

function InputNumber() {
  const [number, setNumber] = useState(1);
  const dispatch = useDispatch();

  function handleInput(e) {
    const val = parseInt(e.target.value);
    dispatch(numberRounds(val));
    setNumber(val);
  }

  return (
    <div className="start__inner">
      <label htmlFor="number" className="start__label">
        Enter the number of rounds:
      </label>
      <input
        value={number}
        id="number"
        type="number"
        min="1"
        max="15"
        className="start__input"
        placeholder="1"
        onInput={handleInput}
      />
    </div>
  );
}

export default InputNumber;
