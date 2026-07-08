import { motion } from "framer-motion";
import { Trophy, BarChart3, Medal } from "lucide-react";
import UserAvatar from "../common/UserAvatar";

const ProfilePreview = ({ profile }) => {
  if (!profile) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="
        mt-4
        overflow-hidden
        rounded-2xl
        border
        border-violet-500/20
        bg-zinc-900/70
        p-4
        shadow-lg
        backdrop-blur-xl
      "
    >
      {/* Header */}

      <div className="flex items-center gap-4">

        <UserAvatar
          username={profile.username}
          avatar={profile.basic?.avatar}
          size="h-16 w-16"
        />

        <div className="flex-1">

          <h3 className="text-lg font-bold text-white">
            {profile.username}
          </h3>

          <div className="mt-1 flex items-center gap-2">

            <Medal
              size={16}
              className="text-yellow-400"
            />

            <span className="text-sm text-zinc-400">
              Rank #{profile.basic.ranking}
            </span>

          </div>

        </div>

      </div>

      {/* Stats */}

      <div className="mt-5 grid grid-cols-2 gap-3">

        <div className="rounded-xl bg-zinc-800/70 p-3">

          <div className="flex items-center gap-2">

            <Trophy
              size={18}
              className="text-yellow-400"
            />

            <span className="text-sm text-zinc-400">
              Solved
            </span>

          </div>

          <p className="mt-2 text-2xl font-bold text-white">
            {profile.solved.total}
          </p>

        </div>

        <div className="rounded-xl bg-zinc-800/70 p-3">

          <div className="flex items-center gap-2">

            <BarChart3
              size={18}
              className="text-violet-400"
            />

            <span className="text-sm text-zinc-400">
              Contest
            </span>

          </div>

          <p className="mt-2 text-2xl font-bold text-white">
            {profile.contest.rating || "N/A"}
          </p>

        </div>

      </div>
    </motion.div>
  );
};

export default ProfilePreview;