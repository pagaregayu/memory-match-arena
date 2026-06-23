import { themes } from "./themes";
import { shuffleCards } from "../utils/shuffleCards";

export const generateCards = (
  difficulty,
  theme
) => {
  let pairs = 8;

  if (difficulty === "medium")
    pairs = 10;

  if (difficulty === "hard")
    pairs = 18;

  const selectedCards =
    themes[theme].slice(0, pairs);

  const duplicatedCards = [
    ...selectedCards,
    ...selectedCards,
  ];

  const cards = duplicatedCards.map(
    (emoji, index) => ({
      id: index,
      emoji,
      flipped: false,
      matched: false,
    })
  );

  return shuffleCards(cards);
};