import React from 'react'
import { motion } from 'framer-motion'
import { Bot, Sparkles, Zap } from 'lucide-react'

const ChatHeader = () => {
  return (
    <motion.div 
      className="flex items-center justify-between"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      {/* Left side - Title and Logo */}
      <div className="flex items-center space-x-4">
        <motion.div
          className="flex items-center space-x-3"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
                     {/* Custom Logo */}
           <div className="logo-container">
             <div className="w-12 h-12 bg-gradient-to-br from-light-blue to-joinsoftwave-600 rounded-full flex items-center justify-center relative overflow-hidden shadow-lg">
               {/* Your Logo Image */}
               <img 
                 src="/src/assets/logo.png" 
                 alt="JoinSoftWave Logo"
                 className="w-8 h-8 object-contain"
                 onError={(e) => {
                   // Fallback to animated design if logo fails to load
                   e.target.style.display = 'none';
                   e.target.nextSibling.style.display = 'block';
                 }}
               />
               
               {/* Fallback Animated Design */}
               <div className="relative w-8 h-8 hidden">
                 {/* Brain and Circuit Pattern */}
                 <div className="absolute inset-0 bg-white rounded-full opacity-90"></div>
                 {/* Circuit lines */}
                 <div className="absolute top-1 left-1 w-1 h-1 bg-light-blue rounded-full"></div>
                 <div className="absolute top-2 left-3 w-1 h-1 bg-light-blue rounded-full"></div>
                 <div className="absolute top-3 left-1 w-1 h-1 bg-light-blue rounded-full"></div>
                 <div className="absolute top-4 left-4 w-1 h-1 bg-light-blue rounded-full"></div>
                 <div className="absolute top-5 left-2 w-1 h-1 bg-light-blue rounded-full"></div>
                 <div className="absolute top-6 left-5 w-1 h-1 bg-light-blue rounded-full"></div>
                 <div className="absolute top-7 left-3 w-1 h-1 bg-light-blue rounded-full"></div>
                 
                 {/* Curly brace */}
                 <div className="absolute -right-1 top-0 w-2 h-8 bg-light-blue rounded-r-full"></div>
               </div>
             </div>
             
             {/* Wave decoration */}
             <div className="wave-decoration"></div>
           </div>
          
          {/* Company Name */}
          <div className="flex flex-col">
            <motion.h1 
              className="text-2xl font-bold text-white"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              JoinSoftWave Chatbot
            </motion.h1>
            <motion.p 
              className="text-sm text-light-blue/80 font-medium"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              SOFTWARE & AI SOLUTIONS
            </motion.p>
          </div>
        </motion.div>
      </div>
      
      {/* Right side - Status and Icons */}
      <div className="flex items-center space-x-3">
        {/* Online Status */}
        <motion.div 
          className="flex items-center space-x-2 bg-light-blue/20 px-3 py-2 rounded-full"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-xs text-light-blue font-medium">Online</span>
        </motion.div>
        
        {/* AI Status */}
        <motion.div 
          className="flex items-center space-x-2 bg-joinsoftwave-600/20 px-3 py-2 rounded-full"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <Bot className="w-4 h-4 text-light-blue" />
          <span className="text-xs text-light-blue font-medium">AI Active</span>
        </motion.div>
        
        {/* Sparkle Effect */}
        <motion.div
          className="relative"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="w-5 h-5 text-light-blue" />
        </motion.div>
      </div>
    </motion.div>
  )
}

export default ChatHeader
