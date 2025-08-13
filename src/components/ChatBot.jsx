import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, Sparkles } from 'lucide-react'
import ChatHeader from './ChatHeader'
import Message from './Message'
import TypingIndicator from './TypingIndicator'

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'كيف يمكنني مساعدتك في بناء المستقبل JoinSoftWave Chatbot أهلاً بك في اليوم؟',
      timestamp: new Date().toLocaleTimeString('ar-SA', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }),
      isTyping: false
    }
  ])
  
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isApiCalling, setIsApiCalling] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus()
  }, [])

  const handleSendMessage = async () => {
    const trimmed = inputValue.trim()
    if (!trimmed || isTyping || isApiCalling) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString('ar-SA', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }),
      isTyping: false
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)
    setIsApiCalling(true)

    try {
      // Call the API
      const response = await fetch('/chat/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: trimmed
        })
      })

      let botMessage
      if (!response.ok) {
        let errorMsg = 'عذراً، حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.'
        if (response.status === 400) {
          errorMsg = 'عذراً، لم يتم إرسال الرسالة بشكل صحيح. يرجى المحاولة مرة أخرى.'
        }
        botMessage = {
          id: Date.now() + 1,
          type: 'bot',
          content: errorMsg,
          timestamp: new Date().toLocaleTimeString('ar-SA', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
          }),
          isTyping: false
        }
        setTimeout(() => {
          setMessages(prev => [...prev, botMessage])
          setIsTyping(false)
          setIsApiCalling(false)
        }, 1200)
        return
      }

      const data = await response.json()
      botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: data.response || 'عذراً، حدث خطأ في الاستجابة',
        timestamp: new Date().toLocaleTimeString('ar-SA', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        }),
        isTyping: false
      }
      // Simulate typing animation for the response
      setTimeout(() => {
        setMessages(prev => [...prev, botMessage])
        setIsTyping(false)
        setIsApiCalling(false)
      }, 1500 + Math.random() * 1000)
    } catch (error) {
      console.error('API Error:', error)
      setTimeout(() => {
        const botMessage = {
          id: Date.now() + 1,
          type: 'bot',
          content: 'عذراً، حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.',
          timestamp: new Date().toLocaleTimeString('ar-SA', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
          }),
          isTyping: false
        }
        setMessages(prev => [...prev, botMessage])
        setIsTyping(false)
        setIsApiCalling(false)
      }, 1500)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <motion.div 
      className="chat-container p-6 relative"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Header */}
      <ChatHeader />
      
      {/* Chat Messages Area */}
      <div className="mt-6 h-96 overflow-y-auto pr-2 space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.4, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
            >
              <Message message={message} />
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <TypingIndicator />
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input Area */}
      <div className="mt-6 flex items-center space-x-3">
        <motion.div 
          className="flex-1 relative"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="اسأل عن حلول برمجية...."
            className="input-field w-full pr-4 pl-4 text-right font-arabic"
            disabled={isTyping || isApiCalling}
          />
          {inputValue && (
            <motion.div
              className="absolute left-3 top-1/2 transform -translate-y-1/2"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <Sparkles className="w-4 h-4 text-light-blue" />
            </motion.div>
          )}
        </motion.div>
        
        <motion.button
          onClick={handleSendMessage}
          disabled={!inputValue.trim() || isTyping || isApiCalling}
          className="send-button disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  )
}

export default ChatBot
