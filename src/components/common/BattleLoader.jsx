import { motion, AnimatePresence } from "framer-motion";
import { Bot, Brain, Trophy, Sparkles } from "lucide-react";

const BattleLoader = ({ step, messages }) => {
  const progress = ((step + 1) / messages.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl"
    >
      <div className="w-full max-w-xl rounded-3xl border border-violet-500/20 bg-zinc-900/90 p-10 shadow-[0_0_80px_rgba(124,58,237,0.25)]">

        {/* Rotating AI Icon */}
        <div className="flex justify-center">
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            className="rounded-full border border-violet-500/30 bg-violet-600/20 p-6"
          >
            <Bot
              size={60}
              className="text-violet-400"
            />
          </motion.div>
        </div>

        {/* Heading */}
        <h1 className="mt-8 text-center text-4xl font-black">
          Leetcode Battle Arena
        </h1>

        <p className="mt-3 text-center text-zinc-400">
          AI is analyzing both warriors...
        </p>

        {/* Progress */}
        <div className="mt-10">

          <div className="mb-2 flex justify-between text-sm text-zinc-400">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-zinc-800">

            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 0.4,
              }}
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
            />

          </div>

        </div>

        {/* Animated Message */}

        <AnimatePresence mode="wait">

          <motion.div
            key={step}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.35,
            }}
            className="mt-10 flex items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-5"
          >
            <Brain
              className="text-violet-400"
              size={26}
            />

            <div>

              <p className="font-semibold text-white">
                {messages[step]}
              </p>

              <p className="text-sm text-zinc-500">
                AI reasoning in progress...
              </p>

            </div>

          </motion.div>

        </AnimatePresence>

        {/* Bottom Animation */}

        <div className="mt-10 flex justify-center gap-6">

          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          >
            <Brain
              className="text-violet-400"
              size={30}
            />
          </motion.div>

          <motion.div
            animate={{
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          >
            <Sparkles
              className="text-fuchsia-400"
              size={30}
            />
          </motion.div>

          <motion.div
            animate={{
              rotate: [-10, 10, -10],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          >
            <Trophy
              className="text-yellow-400"
              size={30}
            />
          </motion.div>

        </div>

      </div>
    </motion.div>
  );
};

export default BattleLoader;