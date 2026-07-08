import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const CompareButton = ({ onClick, loading = false }) => {
  return (
    <motion.button
      whileHover={{
        scale: 1.03,
      }}
      whileTap={{
        scale: 0.96,
      }}
      transition={{
        duration: 0.2,
      }}
      onClick={onClick}
      disabled={loading}
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        bg-gradient-to-r
        from-violet-600
        to-purple-700
        px-10
        py-4
        font-semibold
        text-white
        shadow-[0_0_35px_rgba(124,58,237,0.45)]
        transition-all
        duration-300
        hover:shadow-[0_0_50px_rgba(124,58,237,0.75)]
        disabled:cursor-not-allowed
        disabled:opacity-60
      "
    >
      {/* Glow Animation */}
      <span
        className="
          absolute
          inset-0
          translate-x-[-120%]
          bg-gradient-to-r
          from-transparent
          via-white/20
          to-transparent
          transition-transform
          duration-700
          group-hover:translate-x-[120%]
        "
      />

      {/* Button Content */}
      <span className="relative flex items-center gap-3">
        <Sparkles size={20} />

        {loading ? "Comparing..." : "Compare Warriors"}

        {!loading && (
          <ArrowRight
            size={20}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        )}
      </span>
    </motion.button>
  );
};

export default CompareButton;