export const getComputerMove = (
  cards
) => {
  const availableCards =
    cards.filter(
      (card) =>
        !card.matched &&
        !card.flipped
    );

  if (
    availableCards.length < 2
  ) {
    return [];
  }

  const shuffled = [
    ...availableCards,
  ].sort(
    () => Math.random() - 0.5
  );

  return [
    shuffled[0],
    shuffled[1],
  ];
};