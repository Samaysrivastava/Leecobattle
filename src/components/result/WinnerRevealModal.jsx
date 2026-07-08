import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import { Trophy, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const WinnerRevealModal = ({
    open,
    winner,
    score,
    onComplete,
}) => {

    const [showConfetti, setShowConfetti] = useState(true);

    useEffect(() => {

        if (!open) return;

        const timer = setTimeout(() => {

            setShowConfetti(false);

            document
                .getElementById("results")
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });

            onComplete?.();

        }, 3000);

        return () => clearTimeout(timer);

    }, [open, onComplete]);

    return (

        <AnimatePresence>

            {open && (

                <motion.div

                    initial={{ opacity: 0 }}

                    animate={{ opacity: 1 }}

                    exit={{ opacity: 0 }}

                    className="
            fixed
            inset-0
            z-[200]
            flex
            items-center
            justify-center
            bg-black/85
            backdrop-blur-md
          "

                >

                    {showConfetti && (
                        <Confetti
                            recycle={false}
                            numberOfPieces={300}
                        />
                    )}

                    <motion.div

                        initial={{
                            scale: 0.5,
                            opacity: 0,
                        }}

                        animate={{
                            scale: 1,
                            opacity: 1,
                        }}

                        transition={{
                            type: "spring",
                            stiffness: 160,
                            damping: 14,
                        }}

                        className="
              relative
              w-[90%]
              max-w-lg
              overflow-hidden
              rounded-3xl
              border
              border-violet-500/40
              bg-zinc-900
              p-10
              shadow-[0_0_80px_rgba(124,58,237,0.4)]
            "

                    >

                        {/* Glow */}

                        <div className="absolute inset-0 bg-violet-600/10 blur-3xl" />

                        <div className="relative flex flex-col items-center">

                            <motion.div

                                animate={{
                                    rotate: [0, -10, 10, -10, 0],
                                }}

                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                }}

                                className="rounded-full bg-yellow-500/15 p-6"

                            >

                                <Trophy

                                    size={70}

                                    className="text-yellow-400"

                                />

                            </motion.div>

                            <p className="mt-8 text-sm uppercase tracking-[8px] text-zinc-400">
                                Winner
                            </p>

                            <h1 className="mt-4 text-center text-5xl font-black text-white">
                                {winner}
                            </h1>

                            <div className="mt-8 flex items-center gap-3 rounded-full bg-violet-600 px-8 py-4">

                                <Sparkles size={22} />

                                <span className="text-3xl font-bold">

                                    {score}

                                </span>

                            </div>

                            <p className="mt-8 text-center text-zinc-400">

                                AI has chosen the strongest warrior.

                            </p>

                        </div>

                    </motion.div>

                </motion.div>

            )}

        </AnimatePresence>

    );

};

export default WinnerRevealModal;