import { actionTypes } from "../actions";

const initialState = {
  numberRounds: 1,
  hit: 0,
  soundEnabled: false,
};

const counterReducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.NUMBER_ROUNDS:
      return { ...state, numberRounds: action.payload };
    case actionTypes.SUCCESSFULLY_HIT:
      return { ...state, hit: state.hit + 1 };
    case actionTypes.INITIAL_HIT:
      return { ...state, hit: 0 };
    case actionTypes.INITIAL:
      return { ...initialState };
    case actionTypes.ENABLE_SOUND:
      return {
        ...state,
        soundEnabled: true,
      };
    default:
      return state;
  }
};

export default counterReducer; 
