import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

const AICompanionChat = () => {
  const navigate = useNavigate();
  const { selectedCompanion } = useGame();
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: `Greetings! I'm ${selectedCompanion?.name || 'your companion'}. Ready for an adventure?`,
      timestamp: new Date(),
    },
    {
      id: 2,
      sender: 'ai',
      text: 'Type "start game" to begin your escape, or ask me anything about the game!',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('start') && lowerMessage.includes('game')) {
      setTimeout(() => navigate('/play'), 1000);
      return "Let's go! Launching the game... 🚀";
    }

    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello there! Ready to escape through the blocky waters? 🌊";
    }

    if (lowerMessage.includes('help')) {
      return "Here's what you can do: Navigate treacherous waters, collect diamonds, avoid obstacles, and compete on the leaderboard! Type 'start game' when you're ready!";
    }

    if (lowerMessage.includes('tip') || lowerMessage.includes('tips')) {
      const tips = [
        "Collect power-ups to boost your boat! ⚡",
        "Watch out for obstacles - they'll slow you down! 🚧",
        "Diamonds give you bonus points! 💎",
        "Use your companion's special ability strategically! 🎮",
        "Higher agility means better turning! 🔄",
      ];
      return tips[Math.floor(Math.random() * tips.length)];
    }

    if (lowerMessage.includes('boat') || lowerMessage.includes('ship')) {
      return `You're currently using ${selectedCompanion?.name}! Want to upgrade? Check the Items panel! 🚤`;
    }

    if (lowerMessage.includes('score') || lowerMessage.includes('leaderboard')) {
      return "Climb the leaderboard by surviving longer and collecting more diamonds! Check your ranking after each game! 🏆";
    }

    // Default responses
    const defaultResponses = [
      "Interesting question! Ready to test your skills in the game? 🎮",
      "I'm here to help! Type 'start game' to begin your adventure! 🌊",
      "The blocky waters await! Ask me for 'tips' or 'help' anytime! ⚡",
      "Every decision matters out there! Want to know more? 🤔",
    ];

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: inputValue,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        sender: 'ai',
        text: getAIResponse(inputValue),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="panel-stone h-full flex flex-col">
      {/* Header */}
      <div className="border-b-4 border-black p-4 bg-minecraft-wood">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-4xl"
          >
            {selectedCompanion?.image}
          </motion.div>
          <div>
            <h3 className="text-lg font-bold text-minecraft-gold">
              {selectedCompanion?.name}
            </h3>
            <p className="text-xs text-minecraft-emerald">{selectedCompanion?.ability}</p>
          </div>
          <div className="ml-auto">
            <div className="w-3 h-3 bg-minecraft-emerald rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-hidden p-3 md:p-4 flex flex-col-reverse">
        <div className="space-y-3">
          <AnimatePresence>
            {messages.slice(-5).map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] ${
                  message.sender === 'user'
                    ? 'chat-bubble bg-minecraft-emerald text-black'
                    : 'chat-bubble bg-minecraft-dark text-white'
                }`}
              >
                <p className="text-xs mb-1 font-bold">
                  {message.sender === 'user' ? 'You' : selectedCompanion?.name}
                </p>
                <p className="text-sm">{message.text}</p>
              </div>
            </motion.div>
          ))}
          </AnimatePresence>
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t-4 border-black p-4 bg-minecraft-wood space-y-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 input-minecraft text-sm"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendMessage}
            className="btn-primary px-6"
          >
            Send
          </motion.button>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 flex-wrap">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/play')}
            className="btn-primary text-xs px-4 py-2"
          >
            🎮 Start Game
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setInputValue('tips')}
            className="btn-secondary text-xs px-4 py-2"
          >
            💡 Get Tips
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default AICompanionChat;
