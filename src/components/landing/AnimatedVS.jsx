import { motion } from "framer-motion";

const AnimatedVS = () => {
  return (
    <motion.div
      animate={{
        scale: [1, 1.08, 1],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="relative flex items-center justify-center"
    >
      {/* Outer Glow */}
      <div className="absolute h-24 w-24 rounded-full bg-violet-600/20 blur-xl" />

      {/* Ring */}
      <div className="absolute h-20 w-20 rounded-full border border-violet-500/40" />

      {/* Circle */}
      <div
        className="
          relative
          flex
          h-20
          w-20
          items-center
          justify-center
          rounded-full
          bg-gradient-to-br
          from-violet-600
          to-purple-800
          text-2xl
          font-bold
          text-white
          shadow-[0_0_35px_rgba(124,58,237,0.55)]
        "
      >
        VS
      </div>
    </motion.div>
  );
};

export default AnimatedVS;