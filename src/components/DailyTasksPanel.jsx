import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';

const DailyTasksPanel = () => {
  const { dailyTasks, completeTask } = useGame();

  const handleClaimReward = (taskId) => {
    completeTask(taskId);
    setTimeout(() => {
      alert('Reward claimed! 🎉');
    }, 100);
  };

  return (
    <div className="panel-wood h-full flex flex-col">
      {/* Header */}
      <div className="border-b-4 border-black p-2 bg-minecraft-wood">
        <div className="flex items-center gap-2">
          <span className="text-xl">📋</span>
          <div>
            <h3 className="text-sm font-bold text-minecraft-gold">Daily Tasks</h3>
            <p className="text-xs text-minecraft-iron">
              {dailyTasks.filter(t => t.completed).length}/{dailyTasks.length}
            </p>
          </div>
        </div>
      </div>

      {/* Tasks List */}
      <div className="flex-1 overflow-hidden p-2 flex flex-col gap-2">
        {dailyTasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`panel-stone p-2 relative ${
              task.completed ? 'opacity-60' : ''
            }`}
          >
            {/* Completion Badge */}
            {task.completed && (
              <div className="absolute -right-1 -top-1 bg-minecraft-emerald text-black px-2 py-0.5 border-2 border-black text-xs font-bold">
                ✓
              </div>
            )}

            {/* Task Content */}
            <div className="flex items-start gap-2 mb-2">
              <div className="text-lg">{task.completed ? '✅' : '📌'}</div>
              <div className="flex-1 min-w-0">
                <h4 className={`text-xs font-bold mb-1 ${
                  task.completed ? 'text-minecraft-iron line-through' : 'text-minecraft-gold'
                }`}>
                  {task.title}
                </h4>
                <div className="text-xs text-minecraft-emerald">
                  {task.reward}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-minecraft-iron">Progress</span>
                <span className={task.completed ? 'text-minecraft-emerald' : 'text-white'}>
                  {task.progress}/{task.target}
                </span>
              </div>
              <div className="stat-bar h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(task.progress / task.target) * 100}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className={`stat-bar-fill ${
                    task.completed ? 'bg-minecraft-emerald' : 'bg-minecraft-gold'
                  }`}
                />
              </div>
            </div>

            {/* Claim Button - Only show if completed */}
            {task.completed && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleClaimReward(task.id)}
                className="btn-primary w-full mt-2 text-xs py-1"
              >
                🎁 Claim
              </motion.button>
            )}
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t-4 border-black p-2 bg-minecraft-wood">
        <div className="text-xs text-center text-minecraft-iron">
          Resets: 23:45:12
        </div>
      </div>
    </div>
  );
};

export default DailyTasksPanel;