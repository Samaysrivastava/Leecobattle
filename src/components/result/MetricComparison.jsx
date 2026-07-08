import { motion } from "framer-motion";
import { Swords, Crown } from "lucide-react";

const metrics = [
    { key: "problemSolving", label: "Problem Solving" },
    { key: "difficulty", label: "Difficulty" },
    { key: "contest", label: "Contest" },
    { key: "consistency", label: "Consistency" },
    { key: "activity", label: "Activity" },
    { key: "knowledgeBreadth", label: "Knowledge Breadth" },
    { key: "advancedTopics", label: "Advanced Topics" },
    { key: "growth", label: "Growth" },
    { key: "interviewReadiness", label: "Interview Ready" },
    { key: "competitiveProgramming", label: "Competitive Programming" },
];

const BattleRow = ({
    label,
    left,
    right,
}) => {

    const total = Math.max(left + right, 1);

    const leftWidth = (left / total) * 100;

    const rightWidth = (right / total) * 100;

    const leftWinner = left > right;

    const rightWinner = right > left;
    const draw = left === right;

    return (

        <motion.div

            initial={{
                opacity: 0,
                y: 25,
            }}

            whileInView={{
                opacity: 1,
                y: 0,
            }}

            viewport={{
                once: true,
            }}

            transition={{
                duration: 0.5,
            }}

            className="mb-8"

        >

            {/* Numbers */}

            <div className="mb-3 flex items-center justify-between">

                <div className="flex items-center gap-2">

                    <span
                        className={`
              text-lg
              font-bold

              ${leftWinner
                                ? "text-yellow-400"
                                : "text-violet-300"}
            `}
                    >
                        {left}
                    </span>

                    {leftWinner && (
                        <Crown
                            size={18}
                            className="text-yellow-400"
                        />
                    )}

                </div>

                <motion.div
                    whileHover={{
                        scale: 1.05,
                    }}
                    className="
        flex
        items-center
        gap-2
        rounded-full
        border
        border-zinc-700
        bg-zinc-900
        px-5
        py-2
    "
                >

                    <Swords
                        size={18}
                        className="text-violet-400"
                    />

                    <span className="font-semibold">
                        {label}
                    </span>

                    {draw && (
                        <span className="rounded-full bg-zinc-700 px-2 py-1 text-xs">
                            Draw
                        </span>
                    )}

                </motion.div>

                <div className="flex items-center gap-2">

                    {rightWinner && (
                        <Crown
                            size={18}
                            className="text-yellow-400"
                        />
                    )}

                    <span
                        className={`
              text-lg
              font-bold

              ${rightWinner
                                ? "text-yellow-400"
                                : "text-blue-300"}
            `}
                    >
                        {right}
                    </span>

                </div>

            </div>

            {/* Bars */}

            <div className="flex items-center gap-6">

                {/* Left */}

                <div className="flex-1">

                    <div className="h-3 overflow-hidden rounded-full bg-zinc-800">

                        <motion.div

                            initial={{
                                width: 0,
                            }}

                            whileInView={{
                                width: `${leftWidth}%`,
                            }}

                            transition={{
                                duration: 0.9,
                            }}

                            className={`
                                h-full
                                rounded-full
                                ${leftWinner
                                    ? "bg-gradient-to-r from-yellow-400 to-orange-400"
                                    : "bg-gradient-to-r from-violet-500 to-fuchsia-500"
                                }
                            `}

                        />

                    </div>

                </div>

                {/* Center */}
                <div className="flex items-center justify-center">

                    <motion.div
                        whileHover={{
                            rotate: 180,
                            scale: 1.15,
                        }}
                        transition={{
                            duration: 0.4,
                        }}
                        className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              border
              border-violet-500/30
              bg-zinc-900
            "
                    >
                        <Swords
                            size={22}
                            className="text-violet-400"
                        />
                    </motion.div>

                </div>

                {/* Right */}

                <div className="flex-1">

                    <div className="h-3 overflow-hidden rounded-full bg-zinc-800">

                        <motion.div
                            initial={{
                                width: 0,
                            }}
                            whileInView={{
                                width: `${rightWidth}%`,
                            }}
                            transition={{
                                duration: 0.9,
                            }}
                            className={`
                            ml-auto
                            h-full
                            rounded-full
                            ${rightWinner
                                    ? "bg-gradient-to-l from-yellow-400 to-orange-400"
                                    : "bg-gradient-to-l from-blue-500 to-cyan-400"
                                }
                            `}
                        />

                    </div>

                </div>

            </div>

        </motion.div>

    );

};

const MetricComparison = ({ user1, user2 }) => {
    let leftWins = 0;
    let rightWins = 0;

    metrics.forEach(metric => {

        if (user1.scores[metric.key] > user2.scores[metric.key])
            leftWins++;

        else if (user2.scores[metric.key] > user1.scores[metric.key])
            rightWins++;

    });
    return (

        <motion.div

            initial={{
                opacity: 0,
                y: 40,
            }}

            whileInView={{
                opacity: 1,
                y: 0,
            }}

            viewport={{
                once: true,
            }}

            transition={{
                duration: 0.6,
            }}

            className="
        mt-14
        rounded-3xl
        border
        border-zinc-800
        bg-zinc-900/70
        p-8
        backdrop-blur-xl
      "

        >

            <div className="mb-10 text-center">

                <motion.h2

                    initial={{
                        scale: 0.9,
                    }}

                    whileInView={{
                        scale: 1,
                    }}

                    className="text-3xl font-black"

                >

                    ⚔ Battle Statistics

                </motion.h2>

                <div className="mt-4 flex items-center justify-center gap-8">

                    <div className="text-center">

                        <p className="text-4xl font-black text-violet-400">
                            {leftWins}
                        </p>

                        <p className="text-sm text-zinc-400">
                            Metrics Won
                        </p>

                    </div>

                    <div className="text-2xl font-bold text-zinc-500">
                        VS
                    </div>

                    <div className="text-center">

                        <p className="text-4xl font-black text-blue-400">
                            {rightWins}
                        </p>

                        <p className="text-sm text-zinc-400">
                            Metrics Won
                        </p>

                    </div>

                </div>

            </div>

            <div className="space-y-3">

                {metrics.map((metric) => (

                    <BattleRow

                        key={metric.key}

                        label={metric.label}

                        left={user1.scores[metric.key]}

                        right={user2.scores[metric.key]}

                    />

                ))}

            </div>

        </motion.div>

    );

};

export default MetricComparison;