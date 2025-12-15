import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { MapPin, User } from 'lucide-react';

function ChatMessage({ message, index, storeColor = '#CC0000', storeLogo = '🛒' }) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-md ${
          isUser ? 'bg-gradient-to-br from-gray-700 to-gray-900' : ''
        }`}
        style={!isUser ? { backgroundColor: storeColor } : {}}
      >
        {isUser ? (
          <User size={20} className="text-white" />
        ) : (
          <span className="text-lg">{storeLogo}</span>
        )}
      </motion.div>

      {/* Message Bubble */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, delay: 0.15 }}
        className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-sm ${
          isUser
            ? 'bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-tr-sm'
            : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'
        }`}
      >
        <div className={`prose prose-sm max-w-none ${isUser ? 'prose-invert' : ''}`}>
          <ReactMarkdown
            components={{
              p: ({ children }) => <p className="m-0 leading-relaxed">{children}</p>,
              strong: ({ children }) => (
                <strong 
                  className="font-bold"
                  style={{ color: isUser ? 'white' : storeColor }}
                >
                  {children}
                </strong>
              ),
              ul: ({ children }) => <ul className="my-2 space-y-1 list-disc list-inside">{children}</ul>,
              ol: ({ children }) => <ol className="my-2 space-y-1 list-decimal list-inside">{children}</ol>,
              li: ({ children }) => <li className="text-sm">{children}</li>,
            }}
          >
            {message.content}
          </ReactMarkdown>
        </div>
        
        {/* Location indicator for assistant messages with aisle info */}
        {!isUser && message.content.match(/[A-Z]\d+|Floor \d|Aisle|Department|Section/i) && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-2 pt-2 border-t border-gray-100 flex items-center gap-1 text-xs"
            style={{ color: storeColor }}
          >
            <MapPin size={12} />
            <span>Location info included</span>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default ChatMessage;
