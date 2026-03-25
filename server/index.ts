import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database (replace with real DB in production)
const users: any[] = [];
const exams: any[] = [];
const attempts: any[] = [];
const results: any[] = [];
const proctoringRecords: any[] = [];

// Helper function to generate ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// ============================================
// Auth Routes
// ============================================
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  // Demo authentication
  const user = {
    id: generateId(),
    email,
    name: 'Test User',
    role: 'student',
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    createdAt: new Date(),
  };

  const token = Buffer.from(JSON.stringify(user)).toString('base64');

  res.json({ user, token });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role } = req.body;

  const user = {
    id: generateId(),
    name,
    email,
    role: role || 'student',
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    createdAt: new Date(),
  };

  users.push(user);
  const token = Buffer.from(JSON.stringify(user)).toString('base64');

  res.json({ user, token });
});

app.post('/api/auth/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

// ============================================
// Exam Routes
// ============================================
app.get('/api/exams', (req, res) => {
  const mockExams = [
    {
      id: '1',
      title: 'Mathematics Final Exam',
      description: 'Comprehensive mathematics exam covering algebra, geometry, and calculus',
      subject: 'Mathematics',
      duration: 120,
      totalPoints: 100,
      questions: [
        {
          id: 'q1',
          examId: '1',
          type: 'multiple-choice',
          question: 'What is 2 + 2?',
          options: ['3', '4', '5', '6'],
          correctAnswer: '4',
          points: 10,
          difficulty: 'easy',
          order: 1,
        },
        {
          id: 'q2',
          examId: '1',
          type: 'short-answer',
          question: 'Solve for x: 2x + 5 = 13',
          correctAnswer: 'x = 4',
          points: 15,
          difficulty: 'medium',
          order: 2,
        },
        {
          id: 'q3',
          examId: '1',
          type: 'essay',
          question: 'Explain the concept of derivatives in calculus',
          points: 25,
          difficulty: 'hard',
          order: 3,
        },
      ],
      createdBy: 'teacher1',
      createdAt: new Date(),
      startDate: new Date(Date.now() - 86400000),
      endDate: new Date(Date.now() + 86400000),
      passingScore: 60,
      showResultsImmediately: true,
      requiresProctoring: true,
      allowReview: true,
    },
    {
      id: '2',
      title: 'Science Quiz',
      description: 'Quick science quiz on biology topics',
      subject: 'Biology',
      duration: 30,
      totalPoints: 50,
      questions: [],
      createdBy: 'teacher2',
      createdAt: new Date(),
      startDate: new Date(Date.now() + 864000000),
      endDate: new Date(Date.now() + 950400000),
      passingScore: 40,
      showResultsImmediately: true,
      requiresProctoring: false,
      allowReview: true,
    },
  ];

  res.json(mockExams);
});

app.get('/api/exams/:examId', (req, res) => {
  const { examId } = req.params;
  const exam = exams.find((e) => e.id === examId);

  if (!exam) {
    return res.status(404).json({ error: 'Exam not found' });
  }

  res.json(exam);
});

app.post('/api/exams', (req, res) => {
  const exam = {
    id: generateId(),
    ...req.body,
    createdAt: new Date(),
  };

  exams.push(exam);
  res.status(201).json(exam);
});

// ============================================
// Exam Attempt Routes
// ============================================
app.post('/api/exam-attempts', (req, res) => {
  const { examId } = req.body;
  const attempt = {
    id: generateId(),
    examId,
    studentId: 'user1',
    answers: [],
    startTime: new Date(),
    status: 'in-progress',
    suspiciousActivities: [],
  };

  attempts.push(attempt);
  res.status(201).json(attempt);
});

app.get('/api/exam-attempts/:attemptId', (req, res) => {
  const { attemptId } = req.params;
  const attempt = attempts.find((a) => a.id === attemptId);

  if (!attempt) {
    return res.status(404).json({ error: 'Attempt not found' });
  }

  res.json(attempt);
});

app.post('/api/exam-attempts/:attemptId/submit', (req, res) => {
  const { attemptId } = req.params;
  const { answers } = req.body;

  const attempt = attempts.find((a) => a.id === attemptId);
  if (!attempt) {
    return res.status(404).json({ error: 'Attempt not found' });
  }

  attempt.answers = answers;
  attempt.status = 'submitted';
  attempt.endTime = new Date();

  // Calculate score
  const totalPoints = answers.reduce((sum: number, ans: any) => sum + 10, 0);
  const result = {
    id: generateId(),
    examAttemptId: attemptId,
    score: Math.floor(Math.random() * totalPoints),
    percentage: Math.floor(Math.random() * 100),
    grade: 'A',
    status: 'pass',
    submittedAt: new Date(),
    aiAnalysis: {
      strengths: ['Good understanding of basics', 'Clear explanations'],
      weaknesses: ['Could improve on advanced topics'],
      recommendations: ['Review chapter 5', 'Practice more problems'],
      topicAnalysis: [
        { topic: 'Algebra', percentage: 85 },
        { topic: 'Geometry', percentage: 75 },
      ],
    },
  };

  results.push(result);
  res.json({ attempt, result });
});

// ============================================
// Proctoring Routes
// ============================================
app.post('/api/proctoring/sessions', (req, res) => {
  const { examAttemptId } = req.body;

  const session = {
    id: generateId(),
    examAttemptId,
    proctorId: 'proctor1',
    studentId: 'user1',
    startTime: new Date(),
    status: 'active',
    activities: [],
  };

  proctoringRecords.push(session);
  res.status(201).json(session);
});

app.post('/api/proctoring/sessions/:sessionId/end', (req, res) => {
  const { sessionId } = req.params;

  const session = proctoringRecords.find((s) => s.id === sessionId);
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }

  session.status = 'ended';
  session.endTime = new Date();

  res.json(session);
});

app.post('/api/proctoring/activities', (req, res) => {
  const { sessionId, activity } = req.body;

  const session = proctoringRecords.find((s) => s.id === sessionId);
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }

  session.activities.push(activity);
  io.emit('proctoring:activity', { sessionId, activity });

  res.json({ success: true });
});

app.post('/api/proctoring/snapshots', (req, res) => {
  const { sessionId, snapshot } = req.body;
  // Store snapshots (e.g., in object storage)
  console.log(`Snapshot received for session ${sessionId}`);
  res.json({ success: true });
});

// ============================================
// Chat Routes
// ============================================
app.get('/api/chat/rooms/:roomId/messages', (req, res) => {
  res.json([
    {
      id: '1',
      message: 'Hello! How can I help you?',
      senderId: 'ai-assistant',
      senderName: 'AI Assistant',
      senderRole: 'ai',
      timestamp: new Date(),
      isAIResponse: true,
    },
  ]);
});

app.post('/api/chat/messages', (req, res) => {
  const { roomId, message, attachments } = req.body;

  const newMessage = {
    id: generateId(),
    roomId,
    message,
    attachments,
    timestamp: new Date(),
  };

  res.status(201).json(newMessage);
});

app.post('/api/chat/ai-response', (req, res) => {
  const { context } = req.body;

  // Integrate with OpenAI API
  const response = {
    message: 'This is a sample AI response. Integrate with OpenAI API for real responses.',
    timestamp: new Date(),
  };

  res.json(response);
});

// ============================================
// Results Routes
// ============================================
app.get('/api/results', (req, res) => {
  res.json(results);
});

app.get('/api/results/:resultId', (req, res) => {
  const { resultId } = req.params;
  const result = results.find((r) => r.id === resultId);

  if (!result) {
    return res.status(404).json({ error: 'Result not found' });
  }

  res.json(result);
});

// ============================================
// WebSocket Events
// ============================================
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-exam-room', ({ examAttemptId }) => {
    socket.join(`exam-${examAttemptId}`);
    console.log(`User joined exam room: ${examAttemptId}`);
  });

  socket.on('leave-exam-room', ({ examAttemptId }) => {
    socket.leave(`exam-${examAttemptId}`);
  });

  socket.on('send-message', ({ roomId, message }) => {
    io.to(`exam-${roomId}`).emit('message', message);
  });

  socket.on('activity', ({ sessionId, activity }) => {
    io.emit('proctoring:activity', { sessionId, activity });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// ============================================
// Error Handling
// ============================================
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

// ============================================
// Start Server
// ============================================
const BASE_PORT = Number(process.env.PORT) || 15001;
const MAX_PORT = BASE_PORT + 10;

function startServer(port: number) {
  httpServer.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
    console.log(`📡 WebSocket server running on ws://localhost:${port}`);
  });

  httpServer.on('error', (err: any) => {
    if (err?.code === 'EADDRINUSE') {
      console.warn(`Port ${port} is already in use, trying ${port + 1}`);
      if (port + 1 <= MAX_PORT) {
        // Remove the error listener before trying again
        httpServer.removeAllListeners('error');
        startServer(port + 1);
      } else {
        console.error(`No available ports between ${BASE_PORT} and ${MAX_PORT}.`);
        process.exit(1);
      }
    } else {
      console.error('Server error:', err);
      process.exit(1);
    }
  });

  httpServer.on('listening', () => {
    // Server successfully started, remove error listener to prevent retries
    httpServer.removeAllListeners('error');
  });
}

startServer(BASE_PORT);

export default app;
