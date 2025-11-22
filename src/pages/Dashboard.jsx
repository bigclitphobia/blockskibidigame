import { motion } from 'framer-motion';
import ProfileHeader from '../components/ProfileHeader';
import InAppItemsPanel from '../components/InAppItemsPanel';
import AICompanionChat from '../components/AICompanionChat';
import GlobalChat from '../components/GlobalChat';

const Dashboard = () => {
  return (
    <div className="h-screen overflow-hidden flex flex-col p-4 md:p-6">
      <div className="max-w-[1920px] mx-auto w-full flex flex-col h-full">
        {/* Profile Header */}
        <ProfileHeader />

        {/* Main Content - 3 Column Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 flex-1 mt-4 overflow-hidden"
        >
          {/* Left Column - In-App Items */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 h-full"
          >
            <InAppItemsPanel />
          </motion.div>

          {/* Middle Column - AI Companion */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-5 h-full"
          >
            <AICompanionChat />
          </motion.div>

          {/* Right Column - Global Chat */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-4 h-full"
          >
            <GlobalChat />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
