import WinnerBanner from "./WinnerBanner";
import ProfileCard from "./ProfileCard";
import MetricComparison from "./MetricComparison";
import AIAnalysis from "./AIAnalysis";
import BattleTimeline from "./BattleTimeline";
import { motion } from "framer-motion";
const ResultsSection = ({ data }) => {
    const winnerName = data.winner.winner;

    const winnerScore =
        winnerName === data.user1.username
            ? data.winner.score1
            : data.winner.score2;

    return (
        <section
            id="results"
            className="mx-auto mt-24 max-w-7xl px-6 pb-24"
        >
            {/* Winner */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <WinnerBanner
                    winner={winnerName}
                    score={winnerScore}
                />

                 <BattleTimeline />
            </motion.div>

            {/* Profile Cards */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                    delay: 0.25,
                    duration: 0.5,
                }}
                className="mt-10 grid gap-8 lg:grid-cols-2"
            >
                <ProfileCard
                    user={data.user1}
                    isWinner={
                        data.winner.winner === data.user1.username
                    }
                />

                <ProfileCard
                    user={data.user2}
                    isWinner={
                        data.winner.winner === data.user2.username
                    }
                />
            </motion.div>

            {/* Metric Comparison */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    delay: 0.45,
                    duration: 0.5,
                }}
            >
                <MetricComparison
                    user1={data.user1}
                    user2={data.user2}
                />
            </motion.div>

            {/* AI Analysis */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    delay: 0.65,
                    duration: 0.5,
                }}
            >
                <AIAnalysis
                    analysis={data.analysis}
                />
            </motion.div>
        </section>
    );
};

export default ResultsSection;