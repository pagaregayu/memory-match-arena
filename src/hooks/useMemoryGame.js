import { useState, useEffect } from "react";
import { generateCards } from "../data/cardsGenerator";
import { getComputerMove } from "../utils/aiPlayer";

function useMemoryGame(
  difficulty,
  theme,
  gameMode
) {
  const [cards, setCards] = useState([]);
  const [firstCard, setFirstCard] = useState(null);
  const [secondCard, setSecondCard] = useState(null);

  const [disabled, setDisabled] = useState(false);

  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);

  const [currentTurn, setCurrentTurn] = useState(1);

  const [winner, setWinner] = useState(null);

  const initializeGame = () => {
    const generatedCards = generateCards(
      difficulty,
      theme
    );

    setCards(generatedCards);

    setFirstCard(null);
    setSecondCard(null);

    setPlayer1Score(0);
    setPlayer2Score(0);

    setCurrentTurn(1);

    setWinner(null);

    setDisabled(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (clickedCard) => {
    if (
      disabled ||
      clickedCard.flipped ||
      clickedCard.matched
    ) {
      return;
    }

    setCards((prev) =>
      prev.map((card) =>
        card.id === clickedCard.id
          ? {
              ...card,
              flipped: true,
            }
          : card
      )
    );

    if (!firstCard) {
      setFirstCard(clickedCard);
    } else if (!secondCard) {
      setSecondCard(clickedCard);
    }
  };

  useEffect(() => {
    if (!firstCard || !secondCard)
      return;

    setDisabled(true);

    const isMatch =
      firstCard.emoji ===
      secondCard.emoji;

    if (isMatch) {
      setTimeout(() => {
        setCards((prev) =>
          prev.map((card) =>
            card.emoji ===
            firstCard.emoji
              ? {
                  ...card,
                  matched: true,
                }
              : card
          )
        );

        if (currentTurn === 1) {
          setPlayer1Score(
            (prev) => prev + 1
          );
        } else {
          setPlayer2Score(
            (prev) => prev + 1
          );
        }

        setFirstCard(null);
        setSecondCard(null);

        setDisabled(false);

        // same player continues
      }, 1000);
    } else {
      setTimeout(() => {
        setCards((prev) =>
          prev.map((card) =>
            card.id === firstCard.id ||
            card.id === secondCard.id
              ? {
                  ...card,
                  flipped: false,
                }
              : card
          )
        );

        setFirstCard(null);
        setSecondCard(null);

        setDisabled(false);

        setCurrentTurn((prev) =>
          prev === 1 ? 2 : 1
        );
      }, 1200);
    }
  }, [
    firstCard,
    secondCard,
    currentTurn,
  ]);

  useEffect(() => {
    const allMatched =
      cards.length > 0 &&
      cards.every(
        (card) => card.matched
      );

    if (!allMatched) return;

    if (
      player1Score >
      player2Score
    ) {
      setWinner(
        "👤 Player 1"
      );
    } else if (
      player2Score >
      player1Score
    ) {
      setWinner(
        gameMode === "computer"
          ? "🤖 Computer"
          : "👤 Player 2"
      );
    } else {
      setWinner("🤝 Draw");
    }
  }, [
    cards,
    player1Score,
    player2Score,
    gameMode,
  ]);

  // COMPUTER TURN
  useEffect(() => {
    if (gameMode !== "computer")
      return;

    if (currentTurn !== 2)
      return;

    if (winner) return;

    if (disabled) return;

    if (firstCard || secondCard)
      return;

    const timer = setTimeout(() => {
      const move =
        getComputerMove(cards);

      if (move.length !== 2)
        return;

      const first = move[0];
      const second = move[1];

      // flip first card visibly
      setCards((prev) =>
        prev.map((card) =>
          card.id === first.id
            ? {
                ...card,
                flipped: true,
              }
            : card
        )
      );

      setFirstCard(first);

      // flip second card visibly
      setTimeout(() => {
        setCards((prev) =>
          prev.map((card) =>
            card.id === second.id
              ? {
                  ...card,
                  flipped: true,
                }
              : card
          )
        );

        setSecondCard(second);
      }, 800);
    }, 1000);

    return () =>
      clearTimeout(timer);
  }, [
    currentTurn,
    gameMode,
    winner,
    disabled,
    cards,
    firstCard,
    secondCard,
  ]);

  return {
    cards,
    disabled,
    player1Score,
    player2Score,
    currentTurn,
    winner,
    handleCardClick,
    initializeGame,
  };
}

export default useMemoryGame;