import React from 'react'
import { motion } from 'framer-motion'
import { Bot, User } from 'lucide-react'
import AnimatedText from './AnimatedText'

const Message = ({ message }) => {
  const isBot = message.type === 'bot'
  
  return (
    <motion.div
      className={`flex items-start space-x-3 ${isBot ? 'justify-start' : 'justify-end'}`}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* Avatar and Message for Bot */}
      {isBot && (
        <>
          <motion.div 
            className="avatar flex-shrink-0"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.2 }}
          >
            <Bot className="w-5 h-5" />
          </motion.div>
          
                     <motion.div 
             className="message-bubble relative group"
             whileHover={{ scale: 1.02 }}
             transition={{ duration: 0.2 }}
           >
             {/* Message content with typing animation */}
             <AnimatedText 
               text={message.content} 
               speed={30}
             />
            
            {/* Timestamp */}
            <div className="text-xs text-gray-400 mt-2 text-left opacity-70">
              {message.timestamp}
            </div>
            
            {/* Hover effect - subtle glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-light-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>
        </>
      )}
      
      {/* Message for User */}
      {!isBot && (
        <>
          <motion.div 
            className="message-bubble bg-light-blue/20 border border-light-blue/30 relative group"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            {/* Message content */}
            <div className="text-white text-right font-arabic leading-relaxed">
              {message.content}
            </div>
            
            {/* Timestamp */}
            <div className="text-xs text-light-blue/70 mt-2 text-left">
              {message.timestamp}
            </div>
            
            {/* Hover effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-l from-light-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>
          
          <motion.div 
            className="avatar bg-gradient-to-br from-joinsoftwave-500 to-joinsoftwave-600 flex-shrink-0"
            whileHover={{ scale: 1.1, rotate: -5 }}
            transition={{ duration: 0.2 }}
          >
            <User className="w-5 h-5" />
          </motion.div>
        </>
      )}
    </motion.div>
  )
}

export default Message
