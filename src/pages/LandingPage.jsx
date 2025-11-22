import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWallet } from '../context/WalletContext';

const LandingPage = () => {
  const navigate = useNavigate();
  const { connectWallet, isConnecting, isConnected } = useWallet();
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate random particles
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    if (isConnected) {
      navigate('/dashboard');
    }
  }, [isConnected, navigate]);

  const handleConnect = async () => {
    const account = await connectWallet();
    if (account) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-minecraft-darker via-minecraft-dark to-minecraft-coal">
      {/* Animated Cave Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-minecraft-stone rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-minecraft-dirt rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Animated Torches */}
      <div className="absolute top-20 left-10 torch"></div>
      <div className="absolute top-20 right-10 torch"></div>
      <div className="absolute bottom-20 left-1/4 torch"></div>
      <div className="absolute bottom-20 right-1/4 torch"></div>

      {/* Rising Particles */}
      <div className="particles">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.left}%`,
              bottom: 0,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="panel-stone p-6 md:p-10 lg:p-12 max-w-2xl w-full text-center space-y-6 overflow-hidden"
        >
          {/* Game Logo */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="space-y-4"
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl text-minecraft-emerald text-shadow-pixel break-words px-4">
              BLOCKSKIBIDI
            </h1>
            <h2 className="text-xl md:text-2xl lg:text-3xl text-minecraft-gold text-shadow-pixel">
              ESCAPE
            </h2>
            <div className="flex justify-center gap-2 text-3xl md:text-4xl">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
              >
                🚤
              </motion.span>
              <motion.span
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2, delay: 0.2 }}
              >
                💎
              </motion.span>
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2, delay: 0.4 }}
              >
                ⚡
              </motion.span>
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xs md:text-base text-minecraft-iron px-2"
          >
            Race through blocky waters, collect diamonds, and escape the chaos!
          </motion.p>

          {/* Connect Wallet Button */}
          {!window.ethereum ? (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="space-y-3"
            >
              <div className="panel-wood p-4 space-y-2">
                <p className="text-xs md:text-sm text-minecraft-gold">
                  ⚠️ MetaMask Not Detected
                </p>
                <p className="text-xs text-gray-300">
                  Please install MetaMask to play Blockskibidi Escape
                </p>
                <a
                  href="https://metamask.io/download/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-block text-xs md:text-sm"
                >
                  Download MetaMask
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleConnect}
              disabled={isConnecting}
              className="btn-primary text-xl md:text-2xl w-full animate-glow"
            >
              {isConnecting ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-pulse">Connecting</span>
                  <span className="animate-bounce">.</span>
                  <span className="animate-bounce delay-100">.</span>
                  <span className="animate-bounce delay-200">.</span>
                </span>
              ) : (
                '🎮 Connect Wallet & Play'
              )}
            </motion.button>
          )}

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="space-y-2 text-xs md:text-sm text-minecraft-iron px-2"
          >
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <span className="flex items-center gap-1">
                <span className="text-minecraft-emerald text-xs">✓</span> On-Chain Marketplace
              </span>
              <span className="flex items-center gap-1">
                <span className="text-minecraft-emerald text-xs">✓</span> NFT Based AI Companions
              </span>
              <span className="flex items-center gap-1">
                <span className="text-minecraft-emerald text-xs">✓</span> On-Chain Global Chat
              </span>
              <span className="flex items-center gap-1">
                <span className="text-minecraft-emerald text-xs">✓</span> ZK Proof Leaderboard
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 w-full text-center">
        <p className="text-xs text-minecraft-stone">
          Powered by Somnia Blockhain • Galácticos Lab
        </p>
      </div>
    </div>
  );
};

export default LandingPage;
