import { useState } from "react";

const messages = [
  "Fetching both warriors...",
  "Analyzing solved problems...",
  "Comparing contest ratings...",
  "Measuring coding aura...",
  "Calculating grind level...",
  "AI is choosing the winner...",
];

export default function useBattleAnimation() {
  const [showLoader, setShowLoader] = useState(false);
  const [loaderStep, setLoaderStep] = useState(0);
  const [showWinnerModal, setShowWinnerModal] = useState(false);

  const playBattleAnimation = async () => {
    setShowLoader(true);

    for (let i = 0; i < messages.length; i++) {
      setLoaderStep(i);

      await new Promise((resolve) =>
        setTimeout(resolve, 500)
      );
    }

    setShowLoader(false);

    return true;
  };

  const revealWinner = () => {
    setShowWinnerModal(true);
  };

  const closeWinnerModal = () => {
    setShowWinnerModal(false);

    document
      .getElementById("results")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return {
    showLoader,
    loaderStep,
    showWinnerModal,

    playBattleAnimation,
    revealWinner,
    closeWinnerModal,

    messages,
  };
}