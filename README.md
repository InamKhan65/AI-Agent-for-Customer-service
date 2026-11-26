# Vapi AI Assistant - Thesis Demo Frontend

A production-ready React + Vite + TypeScript web application for demonstrating AI assistant capabilities powered by Vapi. Designed for thesis supervisors and academic reviewers to interact with voice and text-based conversational AI.

## 🎯 Features

- **Voice & Text Interaction**: Seamless communication with Vapi AI assistant
- **Real-Time Session Management**: Start, stop, and monitor active sessions
- **Message Persistence**: Conversation history persists across browser sessions (localStorage)
- **Connection Status Monitoring**: Visual indicators for connection, microphone, and assistant state
- **Responsive Design**: Professional academic interface, optimized for desktop and mobile
- **Error Handling & Recovery**: User-friendly error messages with retry functionality
- **Accessibility**: WCAG-compliant controls with proper labels and focus states

## 🚀 Quick Start

### Prerequisites

- **Node.js** LTS (v18+)
- **npm** (comes with Node.js)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd d:\TKR_ai_agent
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env.local`:
     ```bash
     cp .env.example .env.local
     ```
   - Edit `.env.local` and add your Vapi credentials:
     ```
     VITE_VAPI_PUBLIC_KEY=your_actual_public_key_here
     VITE_VAPI_ASSISTANT_ID=8dff94bb-6124-4f27-b0a0-6131919402c4
     ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The app will open automatically at `http://localhost:5173`

## 📝 Build & Deployment

### Local Build Verification

```bash
# Verify TypeScript has no errors
npm run tsc

# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Deploy to Vercel

1. **Push your code to GitHub**

2. **Connect to Vercel:**
   - Visit https://vercel.com/new
   - Import your repository
   - Framework: **Vite**

3. **Set Environment Variables in Vercel:**
   - In Vercel dashboard → Settings → Environment Variables
   - Add:
     - `VITE_VAPI_PUBLIC_KEY` → your public key
     - `VITE_VAPI_ASSISTANT_ID` → your assistant ID

4. **Deploy:**
   - Push to main branch or click "Deploy" in Vercel dashboard
   - Live site will be available at your Vercel domain

## 🏗️ Project Structure

```
d:\TKR_ai_agent/
├── src/
│   ├── components/
│   │   ├── Hero.tsx              # Landing hero section
│   │   ├── AgentPanel.tsx        # Main agent control interface
│   │   ├── ConnectionStatus.tsx  # Status indicator
│   │   ├── MessageLog.tsx        # Message history display
│   │   └── EthicsNotice.tsx      # Research disclaimer banner
│   ├── hooks/
│   │   └── useVapiAgent.ts       # Vapi SDK integration logic
│   ├── utils/
│   │   └── storage.ts           # localStorage utilities
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── styles/
│   │   └── globals.css          # Academic professional styling
│   ├── App.tsx                   # Main app component
│   └── main.tsx                  # React entry point
├── public/                      # Static assets
├── .env.example                 # Environment template
├── .env.local                   # Local environment (gitignored)
├── .gitignore
├── index.html                   # HTML entry point
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## 🔐 Environment Variables

| Variable | Required | Description |
|----------|----------|------------|
| `VITE_VAPI_PUBLIC_KEY` | ✅ Yes | Your Vapi public API key |
| `VITE_VAPI_ASSISTANT_ID` | ✅ Yes | Assistant ID from Vapi (default provided) |

**Important:** Never commit `.env.local` to version control. Add it to `.gitignore`.

## 🛠️ Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Check TypeScript for errors (no emit)
npm run tsc
```

## 🎨 Design

- **Color Scheme**: Professional academic deep blue (#003d7a) with clean whites and grays
- **Responsive**: Mobile-first design, tested on 375px+ viewports
- **Accessible**: ARIA labels, keyboard navigation, focus states

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers: iOS Safari, Chrome Mobile

## 🐛 Troubleshooting

### npm not found
```bash
# Update PATH environment variable to include C:\Program Files\nodejs
# Or restart your terminal after installing Node.js
```

### "Failed to load Vapi SDK"
- Verify `VITE_VAPI_PUBLIC_KEY` is set in `.env.local`
- Ensure internet connection is available
- Check browser console for detailed errors (F12)

### Microphone not working
- Grant microphone permission when prompted
- Check browser permissions: Settings → Privacy → Microphone
- Verify microphone hardware is functioning

### Messages not persisting
- Check browser's localStorage is enabled (not in private mode)
- StoredMessages expire after 24 hours for privacy
- Click "Clear History" to manually reset

## 📚 Resources

- [Vapi Documentation](https://vapi.ai/docs)
- [Vapi Web SDK](https://github.com/VapiAI/web)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)

## 📄 License

Research demonstration only. Customize the ethics notice in `src/components/EthicsNotice.tsx` with your specific terms.

## ✉️ Support

For issues, questions, or suggestions, please refer to your thesis advisor or Vapi support documentation.

---

**Built for thesis defense and academic evaluation** | April 2026
