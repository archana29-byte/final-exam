# AI-Based Online Examination System

A comprehensive, production-ready online examination platform with advanced AI-powered proctoring, live chat support, real-time monitoring, and detailed result analysis.

## 🌟 Key Features

### Core Examination Features
- **Multiple Question Types**: Multiple-choice, short-answer, essay, and code-based questions
- **Time-Based Exams**: Automatic submission when time expires
- **Question Navigation**: Easy navigation between questions with visual status indicators
- **Question Flagging**: Flag questions to review them later
- **Review Panel**: See all questions with their status at a glance
- **Answer Persistence**: Automatic saving of answers

### AI Proctoring & Security
- **Real-Time Webcam Monitoring**: Face detection to ensure student presence
- **Tab Switch Detection**: Identifies when students switch tabs or windows
- **Window Blur Detection**: Tracks when exam window loses focus
- **Developer Tools Detection**: Prevents use of browser developer tools
- **Copy/Paste Prevention**: Security measures to prevent cheating
- **Activity Logging**: Complete record of suspicious activities
- **Severity Classification**: Low, medium, and high severity incident tracking

### AI-Powered Analysis
- **GPT-4 Integration**: Analyzes essay and code answers using OpenAI API
- **Performance Analytics**: Detailed breakdown of student performance
- **Topic-Wise Analysis**: Identifies strengths and weaknesses in different topics
- **Personalized Recommendations**: AI-generated study recommendations
- **Answer Quality Assessment**: Evaluates clarity, accuracy, and completeness

### Real-Time Communication
- **Live Chat**: Chat with AI assistant during exams
- **AI Support**: Get instant help from AI for clarifications
- **Text Support**: Message proctor for technical issues
- **Message History**: Access previous conversations

### Exam Management
- **Admin Dashboard**: Create and manage exams
- **Exam Templates**: Create exams from templates
- **Batch Operations**: Create multiple exams at once
- **Exam Scheduling**: Set start and end times
- **Negative Marking**: Configure penalty for wrong answers
- **Passing Score**: Set minimum passing percentage

### Results & Analytics
- **Instant Results**: View scores immediately after submission
- **Detailed Report**: Comprehensive analysis of performance
- **Grade Distribution**: See how well you did compared to class averages
- **PDF Export**: Download result reports
- **Performance Trends**: Track improvement over time
- **Topic Mastery**: Visual representation of topic-wise performance

### Proctor Features
- **Live Monitoring**: Watch exam sessions in real-time
- **Activity Dashboard**: Track all suspicious activities
- **Decision Making**: Approve or reject exam submissions
- **Remarks**: Add notes to student submissions
- **Video Recording**: Record exam sessions for review

## 🏗️ Project Structure

```
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components (Button, Input, Card, etc.)
│   │   ├── layout/          # Layout components (Header, Layout)
│   │   ├── exam/            # Exam-related components
│   │   └── proctoring/      # Proctoring components
│   ├── pages/
│   │   ├── Login.tsx        # Login page
│   │   ├── student/         # Student pages
│   │   ├── admin/           # Admin pages
│   │   └── proctor/         # Proctor pages
│   ├── store/               # Zustand state management
│   ├── hooks/               # Custom React hooks
│   ├── services/            # API and WebSocket services
│   ├── types/               # TypeScript definitions
│   ├── utils/               # Utility functions
│   ├── App.tsx              # Main app component
│   └── index.tsx            # Entry point
├── server/
│   └── index.ts             # Express server with Socket.IO
├── public/
│   └── index.html           # HTML template
└── package.json             # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd final-project
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your configuration:
```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=http://localhost:5000
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

### Development

1. **Start both frontend and backend**
```bash
npm run dev:all
```

Or start them separately:

```bash
# Terminal 1: Backend server
npm run server

# Terminal 2: Frontend development
npm run dev
```

2. **Open browser**
```
http://localhost:3000
```

### Demo Credentials
- **Email**: student@email.com
- **Password**: password123

## 📁 File Structure Details

### Components

#### UI Components (`src/components/ui/`)
- `Button.tsx`: Customizable button with variants
- `Input.tsx`: Form input with validation
- `Card.tsx`: Container component with shadow options
- `Alert.tsx`: Alert messages with types
- `Badge.tsx`: Status badges

#### Exam Components (`src/components/exam/`)
- `ExamQuestion.tsx`: Question display with input handling
- `ExamTimer.tsx`: Countdown timer with warnings
- `ExamSidebar.tsx`: Question navigator with status

#### Proctoring Components (`src/components/proctoring/`)
- `ProctoringWebcamView.tsx`: Webcam feed with face detection
- `ActivityMonitor.tsx`: Suspicious activity tracking

### Stores (Zustand State Management)

- `authStore.ts`: Authentication state
- `examStore.ts`: Exam and attempt state
- `proctoringStore.ts`: Proctoring session state
- `chatStore.ts`: Chat messages state
- `slateStore.ts`: UI state

### Hooks

- `useFullscreen.ts`: Fullscreen mode management
- `useTabSwitchDetection.ts`: Tab switching detection
- `useWebcam.ts`: Webcam stream management
- `useSecurity.ts`: Security monitoring
- `useTimer.ts`: Countdown timer logic

### Services

- `api.ts`: API client with interceptors
- `websocket.ts`: Real-time WebSocket communication

### Types (`src/types/`)

- User
- Question
- Exam
- ExamAttempt
- StudentAnswer
- Result
- ChatMessage
- ProctoringSession
- SuspiciousActivity

## 🔧 Configuration

### Tailwind CSS

The project uses Tailwind CSS for styling. Configuration is in `tailwind.config.js`.

### TypeScript

Configured with strict type checking. See `tsconfig.json` for compiler options.

### Vite

Fast build tool configured in `vite.config.ts` with path aliases for cleaner imports.

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new user
- `POST /api/auth/logout` - Logout user

### Exams
- `GET /api/exams` - List all exams
- `GET /api/exams/:id` - Get exam details
- `POST /api/exams` - Create new exam
- `PUT /api/exams/:id` - Update exam
- `DELETE /api/exams/:id` - Delete exam

### Exam Attempts
- `POST /api/exam-attempts` - Start exam
- `GET /api/exam-attempts/:id` - Get attempt
- `POST /api/exam-attempts/:id/submit` - Submit exam

### Proctoring
- `POST /api/proctoring/sessions` - Start proctoring
- `POST /api/proctoring/sessions/:id/end` - End proctoring
- `POST /api/proctoring/activities` - Log activity
- `POST /api/proctoring/snapshots` - Upload snapshot

### Chat
- `GET /api/chat/rooms/:roomId/messages` - Get messages
- `POST /api/chat/messages` - Send message
- `POST /api/chat/ai-response` - Get AI response

### Results
- `GET /api/results` - List all results
- `GET /api/results/:id` - Get result details

## 🔒 Security Features

### Client-Side
✅ Tab switch detection
✅ Window blur detection
✅ Copy/paste prevention
✅ Right-click menu prevention
✅ F12 developer tools detection
✅ Screen capture detection

### Server-Side
✅ JWT authentication
✅ CORS protection
✅ Rate limiting (implement)
✅ Input validation
✅ SQL injection prevention
✅ XSS prevention

## 🤖 AI Integration

### OpenAI API Integration

1. Get API key from [OpenAI](https://platform.openai.com)
2. Add to `.env`:
```env
VITE_OPENAI_API_KEY=your_key_here
```

3. The system uses GPT-4 for:
   - Essay answer analysis
   - Code solution evaluation
   - Performance recommendations
   - Study guide generation

## 📊 Database Schema (To Be Implemented)

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  name VARCHAR(255),
  role ENUM('student', 'proctor', 'admin'),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Exams
CREATE TABLE exams (
  id UUID PRIMARY KEY,
  title VARCHAR(255),
  description TEXT,
  duration INT,
  total_points INT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Questions
CREATE TABLE questions (
  id UUID PRIMARY KEY,
  exam_id UUID REFERENCES exams(id),
  type ENUM('multiple-choice', 'short-answer', 'essay', 'code'),
  question TEXT,
  correct_answer TEXT,
  points INT,
  difficulty ENUM('easy', 'medium', 'hard')
);

-- Exam Attempts
CREATE TABLE exam_attempts (
  id UUID PRIMARY KEY,
  exam_id UUID REFERENCES exams(id),
  student_id UUID REFERENCES users(id),
  start_time TIMESTAMP,
  end_time TIMESTAMP,
  status ENUM('in-progress', 'submitted', 'completed')
);

-- Results
CREATE TABLE results (
  id UUID PRIMARY KEY,
  exam_attempt_id UUID REFERENCES exam_attempts(id),
  score INT,
  grade VARCHAR(2),
  ai_analysis JSONB
);

-- Proctoring Sessions
CREATE TABLE proctoring_sessions (
  id UUID PRIMARY KEY,
  exam_attempt_id UUID REFERENCES exam_attempts(id),
  start_time TIMESTAMP,
  recording_url VARCHAR(255)
);

-- Suspicious Activities
CREATE TABLE suspicious_activities (
  id UUID PRIMARY KEY,
  session_id UUID REFERENCES proctoring_sessions(id),
  type VARCHAR(50),
  severity ENUM('low', 'medium', 'high'),
  timestamp TIMESTAMP
);
```

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### End-to-End Tests
```bash
npm run test:e2e
```

## 📦 Build & Deployment

### Build for production
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

### Docker Deployment
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 5000 3000

CMD ["npm", "run", "dev:all"]
```

## 🔍 Monitoring & Logging

The application logs:
- Authentication events
- Exam submissions
- Suspicious activities
- Server errors
- WebSocket connections/disconnections

Implement logging service:
```typescript
import pino from 'pino';
const logger = pino();
```

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Create a feature branch
2. Commit your changes
3. Push to the branch
4. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=5001 npm run server
```

### WebSocket Connection Issues
- Check if backend server is running
- Verify VITE_WS_URL in .env
- Check for CORS errors in browser console

### Camera/Microphone Not Working
- Check browser permissions
- Ensure HTTPS in production
- Verify getUserMedia is supported

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Socket.IO Documentation](https://socket.io/docs)
- [OpenAI API](https://platform.openai.com/docs)
- [Express.js](https://expressjs.com)

## 🎯 Future Enhancements

- [ ] Mobile app version
- [ ] Blockchain-based certificates
- [ ] Advanced plagiarism detection
- [ ] Machine learning-based proctoring
- [ ] Multi-language support
- [ ] Video proctoring with live proctor
- [ ] Tier-based subscriptions
- [ ] Payment integration
- [ ] Advanced reporting and analytics
- [ ] Integration with learning management systems (LMS)

## 📞 Support

For issues and questions, please create an issue in the repository or contact support@aiexamsystem.com

---

**Made with ❤️ by the AI Exam System Team**
