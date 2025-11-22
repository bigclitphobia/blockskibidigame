import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';

const LeaderboardPanel = () => {
  const { leaderboard } = useGame();

  const getRankColor = (rank) => {
    switch (rank) {
      case 1:
        return 'text-minecraft-gold';
      case 2:
        return 'text-minecraft-iron';
      case 3:
        return 'text-minecraft-redstone';
      default:
        return 'text-minecraft-emerald';
    }
  };

  return (
    <div className="panel-wood h-full flex flex-col">
      {/* Header */}
      <div className="border-b-4 border-black p-2 bg-minecraft-gold">
        <div className="flex items-center gap-2">
          <span className="text-xl">🏆</span>
          <div>
            <h3 className="text-sm font-bold text-black">Leaderboard</h3>
            <p className="text-xs text-minecraft-darker">Top 5</p>
          </div>
        </div>
      </div>

      {/* Leaderboard List */}
      <div className="flex-1 overflow-hidden p-2 flex flex-col gap-2">
        {leaderboard.map((player, index) => (
          <motion.div
            key={player.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`panel-dark p-2 relative ${
              player.rank <= 3 ? 'border-minecraft-gold' : ''
            }`}
          >
            {/* Rank Badge */}
            <div className="absolute -left-1 -top-1">
              <div className={`w-6 h-6 flex items-center justify-center text-xs border-2 border-black font-bold ${
                player.rank <= 3 ? 'bg-minecraft-gold text-black' : 'bg-minecraft-coal text-white'
              }`}>
                {player.rank}
              </div>
            </div>

            <div className="flex items-center gap-2 ml-4">
              {/* Avatar */}
              <div className="text-lg">{player.avatar}</div>

              {/* Player Info */}
              <div className="flex-1 min-w-0">
                <h4 className={`text-xs font-bold truncate ${getRankColor(player.rank)}`}>
                  {player.username}
                </h4>
                <p className="text-xs text-minecraft-emerald">
                  {player.score.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Glow effect for top 3 */}
            {player.rank <= 3 && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255, 170, 0, 0.2), transparent)',
                }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Footer Stats */}
      <div className="border-t-4 border-black p-2 bg-minecraft-wood">
        <div className="flex justify-between text-xs items-center">
          <span className="text-minecraft-iron">Live</span>
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 bg-minecraft-emerald rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPanel;