import { motion } from "framer-motion";

const particles = Array.from({ length: 25 }, (_, index) => ({
  id: index,
  size: Math.random() * 8 + 4,
  left: Math.random() * 100,
  duration: Math.random() * 10 + 10,
  delay: Math.random() * 5,
}));

const FloatingParticles = () => {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{
            y: "110vh",
            x: `${particle.left}vw`,
            opacity: 0,
          }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.7, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "linear",
            delay: particle.delay,
          }}
          className="absolute rounded-full bg-violet-500"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.left}%`,
            filter: "blur(1px)",
            boxShadow: "0 0 15px rgba(124,58,237,0.8)",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;