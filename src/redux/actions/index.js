export const actionTypes = {
  NUMBER_ROUNDS: "NUMBER_ROUNDS",
  SUCCESSFULLY_HIT: "SUCCESSFULLY_HIT",
  INITIAL: "INITIAL",
  INITIAL_HIT: "INITIAL_HIT",
  ENABLE_SOUND: "ENABLE_SOUND",
};

export const numberRounds = (number) => ({
  type: actionTypes.NUMBER_ROUNDS,
  payload: number,
});

export const successfullyHit = () => ({
  type: actionTypes.SUCCESSFULLY_HIT,
});

export const initial = () => ({
  type: actionTypes.INITIAL,
});

export const initialHit = () => ({
  type: actionTypes.INITIAL_HIT,
});

export const enableSound = () => ({
  type: actionTypes.ENABLE_SOUND,
});
