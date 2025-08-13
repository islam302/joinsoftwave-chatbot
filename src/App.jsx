import React, { useState, useEffect } from 'react'
import ChatBot from './components/ChatBot'
import { motion } from 'framer-motion'

function App() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Simulate loading time for smooth entrance
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-dark-blue flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 bg-light-blue/10 rounded-full blur-xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-24 h-24 bg-light-blue/5 rounded-full blur-xl"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-40 h-40 bg-light-blue/5 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Main chatbot container */}
      <motion.div
        className="w-full max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={isLoaded ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{
          duration: 0.8,
          ease: "easeOut",
          type: "spring",
          stiffness: 100
        }}
      >
        <ChatBot />
      </motion.div>

      {/* Footer */}
      <motion.footer
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center text-gray-400 text-sm"
        initial={{ opacity: 0 }}
        animate={isLoaded ? { opacity: 1 } : {}}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <div className="space-y-1">
          <div className="flex items-center justify-center space-x-4 text-xs">
            <a href="#" className="hover:text-light-blue transition-colors duration-300">
              Privacy Policy
            </a>
            <span>|</span>
            <a href="#" className="hover:text-light-blue transition-colors duration-300">
              Terms of Service
            </a>
          </div>
          <div className="text-xs">
            Join SoftWave. All rights reserved 2025 ©
          </div>
        </div>
      </motion.footer>
    </div>
  )
}

export default App
