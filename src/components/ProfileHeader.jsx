import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';
import { useWallet } from '../context/WalletContext';

const ProfileHeader = () => {
  const { 
    username, 
    setUsername, 
    coins, 
    highscore, 
    avatar,
    selectedBoat,
    selectedCompanion,
    selectedGun 
  } = useGame();
  
  const { disconnect, getShortAddress, account } = useWallet();
  const [isEditing, setIsEditing] = useState(false);
  const [tempUsername, setTempUsername] = useState(username);

  const handleSaveUsername = () => {
    if (tempUsername.trim()) {
      setUsername(tempUsername);
      setIsEditing(false);
    }
  };

  const handleDisconnect = () => {
    if (window.confirm('Are you sure you want to disconnect your wallet?')) {
      disconnect();
    }
  };

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="panel-dark p-3 md:p-4 flex-shrink-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 md:gap-4">
        {/* Left Section - User Info */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Avatar */}
          <div className="hotbar-slot w-12 h-12 md:w-14 md:h-14 text-2xl md:text-3xl">
            {avatar}
          </div>

          {/* Username */}
          <div className="space-y-1">
            {isEditing ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tempUsername}
                  onChange={(e) => setTempUsername(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSaveUsername()}
                  className="input-minecraft text-xs px-2 py-1"
                  maxLength={16}
                  autoFocus
                />
                <button
                  onClick={handleSaveUsername}
                  className="btn-primary text-xs px-2 py-1"
                >
                  ✓
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <h2 className="text-base md:text-lg text-minecraft-gold text-shadow-pixel">
                  {username}
                </h2>
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-minecraft-iron hover:text-minecraft-gold text-xs"
                >
                  ✏️
                </button>
              </div>
            )}
            <p className="text-xs text-minecraft-iron">{getShortAddress(account)}</p>
          </div>
        </div>

        {/* Middle Section - Stats */}
        <div className="flex items-center gap-2 md:gap-3 flex-wrap">
          {/* Coins */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="border-4 border-black bg-minecraft-darker px-3 md:px-4 py-1 md:py-2 shadow-pixel"
          >
            <div className="flex items-center gap-2">
              <span className="text-minecraft-gold text-xl md:text-2xl">💰</span>
              <div className="text-left">
                <p className="text-xs text-minecraft-iron">Coin</p>
                <p className="text-base md:text-lg font-bold text-minecraft-gold">{coins}</p>
              </div>
            </div>
          </motion.div>

          {/* Highscore */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="border-4 border-black bg-minecraft-darker px-3 md:px-4 py-1 md:py-2 shadow-pixel"
          >
            <div className="flex items-center gap-2">
              <span className="text-minecraft-emerald text-xl md:text-2xl">🏆</span>
              <div className="text-left">
                <p className="text-xs text-minecraft-iron">Best</p>
                <p className="text-base md:text-lg font-bold text-minecraft-emerald">{highscore}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Section - Equipment */}
        <div className="flex items-center gap-2">
          {/* Boat */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="hotbar-slot w-10 h-10 md:w-12 md:h-12 group relative"
            title={selectedBoat?.name}
          >
            <span className="text-xl md:text-2xl">{selectedBoat?.image}</span>
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              <div className="panel-dark px-2 py-1 text-xs whitespace-nowrap">
                <p className="text-minecraft-gold">{selectedBoat?.name}</p>
              </div>
            </div>
          </motion.div>

          {/* Companion */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: -5 }}
            className="hotbar-slot w-10 h-10 md:w-12 md:h-12 group relative"
            title={selectedCompanion?.name}
          >
            <span className="text-xl md:text-2xl">{selectedCompanion?.image}</span>
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              <div className="panel-dark px-2 py-1 text-xs whitespace-nowrap">
                <p className="text-minecraft-gold">{selectedCompanion?.name}</p>
              </div>
            </div>
          </motion.div>

          {/* Gun */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="hotbar-slot w-10 h-10 md:w-12 md:h-12 group relative"
            title={selectedGun?.name}
          >
            <span className="text-xl md:text-2xl">{selectedGun?.image}</span>
            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              <div className="panel-dark px-2 py-1 text-xs whitespace-nowrap">
                <p className="text-minecraft-gold">{selectedGun?.name}</p>
              </div>
            </div>
          </motion.div>

          {/* Disconnect Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDisconnect}
            className="btn-danger text-xs px-3 py-1 ml-2"
          >
            Disconnect
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileHeader;
