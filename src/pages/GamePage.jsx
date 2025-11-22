import { motion } from 'framer-motion';
import ProfileHeader from '../components/ProfileHeader';
import UnityGameFrame from '../components/UnityGameFrame';
import LeaderboardPanel from '../components/LeaderboardPanel';
import DailyTasksPanel from '../components/DailyTasksPanel';

const GamePage = () => {
  return (
    <div className="h-screen overflow-hidden flex flex-col p-4 bg-minecraft-darker">
      <div className="max-w-[1600px] mx-auto w-full flex flex-col h-full">
        {/* Profile Header */}
        <ProfileHeader />

        {/* Game Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 flex flex-col lg:grid lg:grid-cols-[260px_1fr_260px] gap-3 mt-4 min-h-0"
        >
          {/* Left: Leaderboard */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="hidden lg:block min-h-0"
          >
            <LeaderboardPanel />
          </motion.div>

          {/* Center: Game Canvas */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center min-h-0 flex-1"
          >
            <UnityGameFrame />
          </motion.div>

          {/* Right: Daily Tasks */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="hidden lg:block min-h-0"
          >
            <DailyTasksPanel />
          </motion.div>

          {/* Mobile: Show panels below game */}
          <div className="lg:hidden grid grid-cols-2 gap-2 h-[200px]">
            <LeaderboardPanel />
            <DailyTasksPanel />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GamePage;