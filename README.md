# JoinSoftWave Chatbot 🚀

A modern, AI-powered chatbot built with React, featuring beautiful animations, Arabic language support, and a stunning dark theme inspired by the JoinSoftWave brand.

## ✨ Features

- **🎨 Beautiful UI/UX**: Dark theme with starry background and smooth animations
- **🌍 Arabic Language Support**: Full RTL support with Arabic typography
- **🤖 AI Chatbot**: Intelligent responses with typing animations
- **⚡ Smooth Animations**: Powered by Framer Motion for fluid interactions
- **📱 Responsive Design**: Works perfectly on all device sizes
- **🎯 Brand Integration**: Custom JoinSoftWave logo and branding
- **🔮 Typing Indicators**: Realistic typing animations for bot responses
- **🎭 Interactive Elements**: Hover effects, glow animations, and micro-interactions

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd joinsoftwave-chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm start` - Start production server

## 🎨 Customization

### Colors
The chatbot uses a custom color palette defined in `tailwind.config.js`:
- Primary: Light Blue (`#38bdf8`)
- Background: Dark Blue (`#0f172a`)
- Accent: Navy (`#1e293b`)
- Text: White and Gray variations

### Fonts
- **English**: Inter (Google Fonts)
- **Arabic**: Tajawal (Google Fonts)

### Animations
All animations are powered by Framer Motion with custom easing and timing functions.

## 🏗️ Project Structure

```
src/
├── components/
│   ├── ChatBot.jsx          # Main chatbot component
│   ├── ChatHeader.jsx       # Header with logo and branding
│   ├── Message.jsx          # Individual message component
│   └── TypingIndicator.jsx  # Typing animation component
├── App.jsx                  # Main application component
├── main.jsx                 # React entry point
└── index.css               # Global styles and Tailwind imports
```

## 🔧 Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **Lucide React** - Beautiful icon library

## 🌟 Special Features

### 1. **Starry Background**
Animated background with floating orbs and subtle glow effects.

### 2. **Custom Logo**
Animated JoinSoftWave logo with brain circuitry design and curly brace.

### 3. **API Integration**
Connected to real AI backend at `https://unachatbot-po0f.onrender.com/chat/` for intelligent responses.

### 4. **Smooth Animations**
- Entrance animations for all components
- Hover effects and micro-interactions
- Typing indicators with realistic timing
- Floating background elements

### 5. **Arabic RTL Support**
Full right-to-left text support with proper Arabic typography.

## 🎯 API Integration

The chatbot is now connected to a real AI backend:

- **Endpoint**: `https://unachatbot-po0f.onrender.com/chat/`
- **Method**: POST
- **Request Body**: `{ "message": "user input" }`
- **Response**: `{ "response": "AI generated response" }`
- **Features**: Real-time AI responses with typing animations

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel/Netlify
The project is configured for easy deployment to modern hosting platforms.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎉 Credits

Built with ❤️ by JoinSoftWave Team

---

**JoinSoftWave** - SOFTWARE & AI SOLUTIONS