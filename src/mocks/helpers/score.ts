export const getScoresFromStorage = (): Record<
  string,
  Record<string, number>
> => {
  const scores = localStorage.getItem("mock_scores");
  return scores ? JSON.parse(scores) : {};
};

export const setScoresInStorage = (
  login: string,
  movieId: number,
  score: number,
) => {
  const allScores = getScoresFromStorage();

  if (!allScores[login]) {
    allScores[login] = {};
  }
  allScores[login][movieId] = score;
  localStorage.setItem("mock_scores", JSON.stringify(allScores));
};

export const getUserScores = (login: string) => {
  const allScores = getScoresFromStorage();

  if (!allScores[login]) {
    allScores[login] = {};
  }
  return allScores[login];
};
