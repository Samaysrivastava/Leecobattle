import { motion } from "framer-motion";
import {
  Search,
  Brain,
  BarChart3,
  Trophy,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Profiles Fetched",
    subtitle: "Successfully fetched both LeetCode profiles",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    subtitle: "AI evaluated strengths & weaknesses",
  },
  {
    icon: BarChart3,
    title: "Metrics Compared",
    subtitle: "10 battle metrics calculated",
  },
  {
    icon: Trophy,
    title: "Winner Declared",
    subtitle: "Battle completed successfully",
  },
];

const BattleTimeline = () => {
  return (
    <section className="mt-16">

      <h2 className="mb-10 text-center text-3xl font-black">
        Battle Timeline
      </h2>

      <div className="relative mx-auto max-w-5xl">

        <div className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 rounded-full bg-zinc-800" />

        <div className="space-y-12">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -80 : 80,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.6,
                }}
                className={`flex items-center ${
                  index % 2 === 0
                    ? "justify-start"
                    : "justify-end"
                }`}
              >
                <div className="w-[45%] rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 backdrop-blur-xl">

                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-violet-600/20">

                    <Icon
                      className="text-violet-400"
                      size={26}
                    />

                  </div>

                  <h3 className="text-xl font-bold">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-zinc-400">
                    {step.subtitle}
                  </p>

                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default BattleTimeline;