# 🚀 Quick Start Guide - AI Exam System

Get up and running in 5 minutes!

## Prerequisites
- Node.js v16+
- npm or yarn
- Terminal/Command Prompt

## 🎯 5-Minute Setup

### Step 1: Clone & Install (2 minutes)
```bash
# Navigate to project directory
cd "final project"

# Install all dependencies
npm install
```

### Step 2: Configure Environment (1 minute)
Create `.env` file in project root:
```
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=http://localhost:5000
VITE_OPENAI_API_KEY=sk-your-api-key-here
PORT=5000
```

### Step 3: Start Development Server (2 minutes)
```bash
# Start both frontend and backend
npm run dev:all
```

Or start separately:
```bash
# Terminal 1: Backend
npm run server

# Terminal 2: Frontend
npm run dev
```

## 🌐 Access Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Demo Credentials:
  - Email: student@email.com
  - Password: password123

## 📁 Project Structure

```
final project/
├── src/                    # Frontend source
│   ├── components/        # React components
│   ├── pages/            # Page components
│   ├── store/            # Zustand stores
│   ├── hooks/            # Custom hooks
│   ├── services/         # API & WebSocket
│   └── App.tsx           # Main app
├── server/               # Backend Express server
├── public/               # Static files
├── package.json          # Dependencies
└── vite.config.ts        # Vite configuration
```

## 🎨 Key Features to Try

### 1. Login
- Use demo credentials to login
  
### 2. Browse Available Exams
- View exam list on dashboard
- See active, upcoming, and past exams

### 3. Take an Exam
- Start active exam
- Answer questions (multiple choice, essay, code)
- Use timer to manage time
- Flag questions for review
- Submit exam

### 4. Monitor Proctoring
- Real-time webcam feed
- Activity monitoring
- Suspicious activity detection

### 5. View Results
- Check scores and performance
- Read AI analysis
- See topic-wise breakdown

## 🔑 Available Routes

| Path | Purpose |
|------|---------|
| `/login` | Login page |
| `/dashboard` | Student dashboard |
| `/exam/:id` | Exam taking page |
| `/results/:id` | Results page |

## 🛠️ Common Commands

```bash
# Development
npm run dev              # Frontend dev server
npm run server          # Backend server
npm run dev:all         # Both at once

# Build
npm run build           # Build for production
npm run preview         # Preview production build

# Code Quality
npm run lint            # Run ESLint
npm run type-check      # TypeScript check

# Database
npm run migrate         # Run migrations (when DB is setup)
```

## 🐛 Troubleshooting

### "npm ERR! not found: tsc"
```bash
npm install typescript --save-dev
```

### "Port 5000 in use"
```bash
# Use different port
PORT=5001 npm run server
```

### "Cannot find module"
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### "Webcam not working"
- Check browser permissions
- Use Chrome (best support)
- Ensure HTTPS in production

## 📦 Project Includes

✅ **Complete Frontend**
- React 18 with TypeScript
- Tailwind CSS styling
- Zustand state management
- Real-time WebSocket

✅ **Complete Backend**
- Express.js REST API
- Socket.IO servers
- Mock database
- JWT authentication

✅ **Security Features**
- Tab switch detection
- Webcam monitoring
- Copy/paste prevention
- Activity logging

✅ **AI Integration**
- OpenAI API ready
- Answer analysis
- Performance recommendations
- Topic breakdown

✅ **Proctoring**
- Face detection
- Screen monitoring
- Activity tracking
- Suspicious alerts

## 🔧 First Steps After Setup

1. **Explore the code**
   - Check `src/components/` for UI components
   - Look at `src/pages/` for page layouts
   - Review `src/store/` for state management

2. **Test the features**
   - Try different exam question types
   - Test the timer and submit
   - Check the proctoring alerts

3. **Connect to database** (optional)
   - Update `.env` with PostgreSQL URL
   - Run migrations
   - Replace mock data with real DB queries

4. **Add OpenAI API**
   - Get API key from platform.openai.com
   - Add to `.env`
   - AI features will work automatically

5. **Customize**
   - Change colors in `tailwind.config.ts`
   - Modify components in `src/components/`
   - Update API endpoints in `server/index.ts`

## 📚 Documentation

- **Full Guide**: See `README.md`
- **Implementation**: See `IMPLEMENTATION_GUIDE.md`
- **API Docs**: See `README.md` API section

## 🤔 Need Help?

1. Check browser console (F12)
2. Check terminal for errors
3. Review comment in code
4. Check documentation files
5. Search GitHub issues

## ✅ Verification Checklist

After setup, verify:

- [ ] npm install completed without errors
- [ ] Dev server started successfully
- [ ] Can access http://localhost:3000
- [ ] Can login with demo credentials
- [ ] Dashboard loads exam list
- [ ] Can start an exam
- [ ] Timer works
- [ ] Can toggle proctoring view
- [ ] Can submit exam

## 🎉 You're Ready!

The AI-based Online Examination System is ready for development!

Start exploring and building amazing features!

---

**Next**: Check out `IMPLEMENTATION_GUIDE.md` for advanced setup and deployment.
