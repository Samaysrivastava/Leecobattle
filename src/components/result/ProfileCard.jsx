import { motion } from "framer-motion";
import {
    Trophy,
    Flame,
    Shield,
    Star,
    Target,
    TrendingUp,
    Crown,
} from "lucide-react";
import {
    Globe,
    Medal,
    BarChart3,
} from "lucide-react";
import UserAvatar from "../common/UserAvatar";
const Stat = ({ icon: Icon, label, value }) => (
    <div className="flex items-center justify-between rounded-xl bg-zinc-800/60 px-4 py-3 transition-all hover:bg-zinc-800">
        <div className="flex items-center gap-2">
            <Icon
                size={18}
                className="text-violet-400"
            />

            <span className="text-sm text-zinc-300">
                {label}
            </span>
        </div>

        <span className="font-semibold text-white">
            {value}
        </span>
    </div>
);

const Chip = ({ text, color }) => (
    <motion.div
        whileHover={{
            scale: 1.08,
        }}
        className={`rounded-full px-3 py-1 text-xs font-semibold ${color}`}
    >
        {text}
    </motion.div>
);

const Progress = ({
    label,
    count,
    percentage,
    color,
}) => (

    <div>

        <div className="mb-2 flex items-center justify-between">

            <span className="font-medium text-zinc-200">
                {label}
            </span>

            <span className="text-sm font-semibold text-zinc-400">
                {count}
            </span>

        </div>

        <div className="h-3 overflow-hidden rounded-full bg-zinc-800">

            <motion.div
                initial={{ width: 0 }}
                whileInView={{
                    width: `${percentage}%`,
                }}
                transition={{
                    duration: 1,
                }}
                className={`h-full rounded-full bg-gradient-to-r ${color}`}
            />

        </div>

    </div>

);
const ProfileCard = ({ user, isWinner }) => {

    const { username, profile, scores } = user;

    console.log(profile);
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 40,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            whileHover={{
                y: -10,
                scale: 1.02,
            }}
            transition={{
                duration: 0.35,
            }}
            className={`
        relative
        overflow-hidden
        rounded-3xl
        border
        transition-all
        duration-500
        backdrop-blur-xl

        ${isWinner
                    ? `
          border-yellow-400
          bg-gradient-to-b
          from-yellow-500/10
          via-zinc-900/90
          to-zinc-950
          shadow-[0_0_70px_rgba(250,204,21,0.45)]
          `
                    : `
          border-zinc-800
          bg-zinc-900/80
          opacity-90
          `
                }
      `}
        >
            {/* Winner Pulse */}

            {isWinner && (
                <motion.div
                    animate={{
                        scale: [1, 1.02, 1],
                        opacity: [0.25, 0.5, 0.25],
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 2,
                    }}
                    className="
            absolute
            inset-0
            rounded-3xl
            border-2
            border-yellow-400
            pointer-events-none
          "
                />
            )}

            {/* Winner Badge */}

            {isWinner && (
                <motion.div
                    initial={{
                        opacity: 0,
                        scale: 0.4,
                        y: -20,
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: 0.3,
                        type: "spring",
                        stiffness: 220,
                    }}
                    className="
            absolute
            right-5
            top-5
            z-20
            flex
            items-center
            gap-2
            rounded-full
            bg-gradient-to-r
            from-yellow-400
            to-orange-400
            px-4
            py-2
            font-bold
            text-black
            shadow-lg
          "
                >
                    <Crown size={18} />

                    Winner
                </motion.div>
            )}

            {/* Header */}

            <div className="relative p-8">

                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-violet-600/20 blur-3xl" />

                <div className="relative flex flex-col items-center">

                    {/* Avatar */}

                    <motion.div
                        whileHover={{
                            rotate: 5,
                        }}
                    >
                        <UserAvatar
                            username={username}
                            avatar={profile.basic?.avatar}
                            size="h-24 w-24"
                            className={
                                isWinner
                                    ? "ring-4 ring-yellow-400 shadow-[0_0_45px_rgba(250,204,21,0.6)]"
                                    : ""
                            }
                        />
                    </motion.div>

                    <h2 className="mt-5 text-2xl font-bold">
                        {username}
                    </h2>

                    <p className="mt-2 rounded-full bg-violet-600/15 px-4 py-1 text-sm text-violet-300">
                        {scores.warriorRank}
                    </p>

                </div>

            </div>

            {/* Stats */}

            <div className="space-y-3 px-6">

                <Stat
                    icon={Star}
                    label="Overall Score"
                    value={scores.overallScore}
                />

                <Stat
                    icon={Flame}
                    label="Grind Level"
                    value={scores.grindLevel}
                />

                <Stat
                    icon={Shield}
                    label="Coding Aura"
                    value={scores.codingAura}
                />

                <Stat
                    icon={Trophy}
                    label="FAANG Ready"
                    value={scores.faangReadiness}
                />

            </div>

            {/* Strengths */}

            <div className="mt-8 px-6">

                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">

                    <TrendingUp
                        size={18}
                        className="text-green-400"
                    />

                    Top Strengths

                </h3>

                <div className="flex flex-wrap gap-3">

                    {scores.strengths.map((item) => (

                        <Chip
                            key={item}
                            text={item}
                            color="bg-green-500/20 text-green-300 border border-green-500/20"
                        />

                    ))}

                </div>

            </div>

            {/* Weaknesses */}

            <div className="mt-8 px-6">

                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">

                    <Target
                        size={18}
                        className="text-red-400"
                    />

                    Weaknesses

                </h3>

                <div className="flex flex-wrap gap-3">

                    {scores.weaknesses.map((item) => (

                        <Chip
                            key={item}
                            text={item}
                            color="bg-red-500/20 text-red-300 border border-red-500/20"
                        />

                    ))}

                </div>

            </div>

            {/* Problems Solved */}

            <div className="mt-8 border-t border-zinc-800 p-6">

                <h3 className="mb-5 text-lg font-semibold">
                    Problems Solved
                </h3>

                <div className="space-y-5">



                    {/* const total = profile.solved.total; */}

                    <Progress
                        label="Easy"
                        count={profile.solved.easy}
                        percentage={(profile.solved.easy / profile.solved.total) * 100}
                        color="from-green-500 to-emerald-400"
                    />

                    <Progress
                        label="Medium"
                        count={profile.solved.medium}
                        percentage={(profile.solved.medium / profile.solved.total) * 100}
                        color="from-yellow-500 to-orange-400"
                    />

                    <Progress
                        label="Hard"
                        count={profile.solved.hard}
                        percentage={(profile.solved.hard / profile.solved.total) * 100}
                        color="from-red-500 to-pink-500"
                    />

                </div>

            </div>

            {/* LeetCode Stats */}

            <div className="mt-8 border-t border-zinc-800 p-6">

                <h3 className="mb-4 text-lg font-semibold">
                    LeetCode Statistics
                </h3>

                <div className="grid grid-cols-2 gap-4">

                    <Stat
                        icon={BarChart3}
                        label="Contest Rating"
                        value={Math.round(profile.contest.rating) || "N/A"}
                    />

                    <Stat
                        icon={Globe}
                        label="Global Rank"
                        value={
                            profile.contest.globalRanking
                                ? `#${profile.contest.globalRanking}`
                                : "N/A"
                        }
                    />

                    <Stat
                        icon={Medal}
                        label="Total Contests"
                        value={profile.contest.attended || 0}
                    />

                    
                    <Stat
                        icon={Crown}
                        label="Rank"
                        value={profile.basic.ranking || "N/A"}
                    />

                </div>

            </div>

            {/* Footer */}

            <div className="border-t border-zinc-800 bg-zinc-950/60 p-5">

                <div className="flex items-center justify-between">

                    <div>

                        <p className="text-xs uppercase tracking-wider text-zinc-500">
                            Overall Rating
                        </p>

                        <h3 className="mt-1 text-3xl font-black text-violet-400">
                            {scores.overallScore}
                        </h3>

                    </div>

                    {isWinner ? (

                        <motion.div
                            animate={{
                                scale: [1, 1.08, 1],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 2,
                            }}
                            className="
                rounded-full
                bg-gradient-to-r
                from-yellow-400
                to-orange-500
                px-5
                py-3
                text-lg
                font-bold
                text-black
              "
                        >
                            🏆 Champion
                        </motion.div>

                    ) : (

                        <div
                            className="
                rounded-full
                bg-zinc-800
                px-5
                py-3
                text-zinc-400
              "
                        >
                            Challenger
                        </div>

                    )}

                </div>

            </div>

        </motion.div>

    );

};

export default ProfileCard;
