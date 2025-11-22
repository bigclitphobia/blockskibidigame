import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../context/GameContext';

const GlobalChat = () => {
  const { chatMessages, sendGlobalMessage, username } = useGame();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;
    
    sendGlobalMessage(inputValue);
    setInputValue('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getUserColor = (user) => {
    if (user === 'System') return 'text-minecraft-gold';
    if (user === 'Admin') return 'text-minecraft-redstone';
    if (user === username) return 'text-minecraft-emerald';
    return 'text-minecraft-diamond';
  };

  return (
    <div className="panel-dark h-full flex flex-col">
      {/* Header */}
      <div className="border-b-4 border-black p-4 bg-minecraft-coal">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💬</span>
            <div>
              <h3 className="text-sm font-bold text-minecraft-gold">Global Chat</h3>
              <p className="text-xs text-minecraft-iron">
                {chatMessages.length} messages
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-minecraft-emerald rounded-full animate-pulse" />
            <span className="text-xs text-minecraft-emerald">Online</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-hidden p-3 md:p-4 flex flex-col-reverse">
        <div className="space-y-2">
          <AnimatePresence>
            {chatMessages.slice(-6).map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, x: -20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-minecraft-darker bg-opacity-50 border-l-2 border-minecraft-emerald p-2 rounded"
            >
              <div className="flex items-baseline gap-2 mb-1">
                <span className={`text-xs font-bold ${getUserColor(message.username)}`}>
                  {message.username}
                </span>
                <span className="text-xs text-minecraft-stone">
                  {formatTime(message.timestamp)}
                </span>
              </div>
              <p className="text-sm text-white break-words">{message.message}</p>
            </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t-4 border-black p-3 bg-minecraft-coal">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1 input-minecraft text-sm py-2"
            maxLength={200}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className={`btn-primary px-4 text-sm ${
              !inputValue.trim() ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            Send
          </motion.button>
        </div>
        <p className="text-xs text-minecraft-iron mt-2">
          {inputValue.length}/200 characters
        </p>
      </div>
    </div>
  );
};

export default GlobalChat;
