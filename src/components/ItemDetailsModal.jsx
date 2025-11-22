import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext';

const ItemDetailsModal = ({ item, itemType, onClose }) => {
  const { 
    coins, 
    buyItem, 
    rentItem, 
    setSelectedBoat, 
    setSelectedCompanion, 
    setSelectedGun 
  } = useGame();

  const handleBuy = () => {
    const success = buyItem(itemType.slice(0, -1), item.id); // Remove 's' from itemType
    if (success) {
      alert(`Successfully purchased ${item.name}!`);
    } else {
      alert('Not enough coins!');
    }
  };

  const handleRent = () => {
    const success = rentItem(itemType.slice(0, -1), item.id);
    if (success) {
      alert(`Successfully rented ${item.name} for one session!`);
    } else {
      alert('Not enough coins!');
    }
  };

  const handleEquip = () => {
    const type = itemType.slice(0, -1); // Remove 's' from itemType
    
    switch(type) {
      case 'boat':
        setSelectedBoat(item);
        break;
      case 'companion':
        setSelectedCompanion(item);
        break;
      case 'gun':
        setSelectedGun(item);
        break;
    }
    
    alert(`Equipped ${item.name}!`);
    onClose();
  };

  const getAllStats = () => {
    switch(itemType) {
      case 'boats':
        return [
          { label: 'Health', value: item.health, max: 150, color: 'redstone' },
          { label: 'Speed', value: item.speed, max: 100, color: 'emerald' },
          { label: 'Agility', value: item.agility, max: 100, color: 'diamond' },
        ];
      case 'companions':
        return [
          { label: 'Damage', value: item.damage, max: 100, color: 'redstone' },
          { label: 'Defense', value: item.defense, max: 100, color: 'iron' },
        ];
      case 'guns':
        return [
          { label: 'Damage', value: item.damage, max: 100, color: 'redstone' },
          { label: 'Fire Rate', value: item.fireRate, max: 100, color: 'gold' },
          { label: 'Accuracy', value: item.accuracy, max: 100, color: 'diamond' },
        ];
      default:
        return [];
    }
  };

  const stats = getAllStats();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        onClick={(e) => e.stopPropagation()}
        className="panel-wood p-6 max-w-md w-full max-h-[90vh] overflow-y-auto scrollbar-minecraft"
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <div className="hotbar-slot w-20 h-20 text-5xl">
              {item.image}
            </div>
            <div>
              <h2 className="text-xl font-bold text-minecraft-gold">
                {item.name}
              </h2>
              {itemType === 'companions' && (
                <p className="text-sm text-minecraft-emerald">{item.ability}</p>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-minecraft-iron hover:text-white text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Stats */}
        <div className="space-y-4 mb-6">
          <h3 className="text-sm text-minecraft-gold border-b-2 border-black pb-2">
            STATISTICS
          </h3>
          {stats.map((stat) => (
            <StatBar key={stat.label} {...stat} />
          ))}
        </div>

        {/* Pricing */}
        <div className="panel-dark p-4 mb-6 space-y-3">
          <h3 className="text-sm text-minecraft-gold">PRICING</h3>
          <div className="flex justify-between items-center">
            <span className="text-sm">Buy (Permanent)</span>
            <span className="text-minecraft-gold font-bold">{item.price} 💰</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm">Rent (Per Session)</span>
            <span className="text-minecraft-iron">{item.rentPrice} 💰</span>
          </div>
          <div className="border-t-2 border-minecraft-stone pt-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-minecraft-iron">Your Coins</span>
              <span className="text-minecraft-gold font-bold">{coins} 💰</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {item.owned ? (
            <button
              onClick={handleEquip}
              className="btn-primary w-full text-sm"
            >
              ⚡ Equip This Item
            </button>
          ) : (
            <>
              <button
                onClick={handleBuy}
                disabled={coins < item.price}
                className={`btn-primary w-full text-sm ${
                  coins < item.price ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                💰 Buy for {item.price} Coins
              </button>
              <button
                onClick={handleRent}
                disabled={coins < item.rentPrice}
                className={`btn-secondary w-full text-sm ${
                  coins < item.rentPrice ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                ⏱️ Rent for {item.rentPrice} Coins
              </button>
            </>
          )}
          <button
            onClick={onClose}
            className="btn-danger w-full text-sm"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Stat Bar Component (Enhanced)
const StatBar = ({ label, value, max, color }) => {
  const colors = {
    emerald: 'bg-minecraft-emerald',
    diamond: 'bg-minecraft-diamond',
    redstone: 'bg-minecraft-redstone',
    gold: 'bg-minecraft-gold',
    iron: 'bg-minecraft-iron',
  };

  const percentage = (value / max) * 100;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-minecraft-iron">{label}</span>
        <span className="text-white">{value} / {max}</span>
      </div>
      <div className="stat-bar">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`stat-bar-fill ${colors[color] || colors.emerald}`}
        />
      </div>
    </div>
  );
};

export default ItemDetailsModal;
