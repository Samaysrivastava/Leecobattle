import Navbar from "../layout/Navbar";
import CompareForm from "./CompareForm";
const Hero = ({
    setCompareResult,
    playBattleAnimation,
    revealWinner,
}) => {
    return (
        <section className="relative min-h-screen overflow-hidden bg-zinc-950 text-white">
            <Navbar />
            {/* Background Glow */}
            <div className="absolute left-1/2 top-40 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-700/20 blur-[150px]" />


            {/* Hero */}

            <div className="relative z-10 mx-auto flex min-h-[calc(100vh-64px)] max-w-7xl flex-col items-center justify-center px-6 pt-15 text-center">

                {/* Badge */}
                <div className="mb-8 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm font-medium tracking-wide text-violet-300 backdrop-blur">
                    ⚡ AI Powered
                </div>

                {/* Heading */}
                <h1 className="max-w-5xl text-5xl font-extrabold leading-tight md:text-7xl">
                    LeetCode{" "}
                    <span className="text-violet-500">
                        Battle
                    </span>{" "}
                    Arena
                </h1>

                {/* Subtitle */}
                <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
                    Compare any two LeetCode profiles and discover who dominates the
                    battlefield using AI Judge, Recruiter Mode, or Roast Mode.
                </p>

                {/* Compare Form Placeholder */}
                <div className="mt-16 w-full flex justify-center">
                    <CompareForm
                        setCompareResult={setCompareResult}
                        playBattleAnimation={playBattleAnimation}
                        revealWinner={revealWinner}
                    />
                </div>

            </div>

        </section>
    );
};

export default Hero;