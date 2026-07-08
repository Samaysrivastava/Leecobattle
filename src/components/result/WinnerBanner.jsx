import { Trophy } from "lucide-react";
import { motion } from "framer-motion";

const WinnerBanner = ({
  winner = "Samay8193",
  score = 91,
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
      }}
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-violet-500/30
        bg-gradient-to-r
        from-violet-600/20
        via-zinc-900
        to-violet-700/20
        p-8
      "
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-violet-600/10 blur-3xl" />

      <div className="relative flex flex-col items-center">

        <div className="mb-4 rounded-full bg-yellow-500/15 p-4">
          <Trophy
            className="text-yellow-400"
            size={42}
          />
        </div>

        <p className="text-zinc-400 uppercase tracking-widest text-sm">
          Winner
        </p>

        <h2 className="mt-2 text-5xl font-black">
          {winner}
        </h2>

        <div className="mt-6 rounded-xl bg-violet-600 px-6 py-3">
          <span className="text-3xl font-bold">
            {score}
          </span>
        </div>

      </div>
    </motion.div>
  );
};

export default WinnerBanner;