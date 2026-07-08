import { useState } from "react";

import Hero from "./components/landing/Hero";
import ResultsSection from "./components/result/ResultsSection";

import FloatingParticles from "./components/common/FloatingParticles";
import BattleLoader from "./components/common/BattleLoader";
import WinnerRevealModal from "./components/result/WinnerRevealModal";

import useBattleAnimation from "./hooks/useBattleAnimation";

function App() {
  const [compareResult, setCompareResult] = useState(null);

  const {
    showLoader,
    loaderStep,
    showWinnerModal,
    playBattleAnimation,
    revealWinner,
    closeWinnerModal,
    messages,
  } = useBattleAnimation();

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <FloatingParticles />

      <Hero
        setCompareResult={setCompareResult}
        playBattleAnimation={playBattleAnimation}
        revealWinner={revealWinner}
      />

      {showLoader && (
        <BattleLoader
          step={loaderStep}
          messages={messages}
        />
      )}

      {compareResult && !showLoader && !showWinnerModal && (
        <ResultsSection
          data={compareResult}
        />
      )}

      {compareResult && (
        <WinnerRevealModal
          open={showWinnerModal}
          winner={compareResult.winner.winner}
          score={
            compareResult.winner.winner === compareResult.user1.username
              ? compareResult.winner.score1
              : compareResult.winner.score2
          }
          onComplete={closeWinnerModal}
        />
      )}
    </div>
  );
}

export default App;