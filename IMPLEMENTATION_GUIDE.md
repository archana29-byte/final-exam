# AI-Based Online Examination System - Implementation Guide

## 📋 Table of Contents
1. [Quick Start](#quick-start)
2. [System Architecture](#system-architecture)
3. [Installation & Setup](#installation--setup)
4. [Development Guide](#development-guide)
5. [Deployment Guide](#deployment-guide)
6. [API Documentation](#api-documentation)
7. [Security Hardening](#security-hardening)
8. [Performance Optimization](#performance-optimization)
9. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Start

### One-Command Setup
```bash
# Clone, install, and run
git clone <repo-url>
cd final-project
npm install
npm run dev:all
```

Access the application at `http://localhost:3000`

---

## 🏗️ System Architecture

### Frontend Architecture
```
React 18 (SPA)
├── Components (Reusable UI)
├── Pages (Route-specific)
├── Hooks (Logic extraction)
├── Store (Zustand state)
├── Services (API & WebSocket)
└── Utils (Helpers & helpers)
```

### Backend Architecture
```
Express.js Server
├── REST API (HTTP endpoints)
├── WebSocket (Real-time events)
├── In-Memory DB (Can connect to PostgreSQL)
└── Socket.IO (Real-time communication)
```

### Real-Time Communication
```
Socket.IO over WebSocket
├── Exam events (submissions, updates)
├── Chat messages (AI & proctors)
├── Proctoring alerts (activities)
└── Notifications (system-wide)
```

### State Management Flow
```
Redux-like pattern with Zustand
App Component
├── Auth Store → User context
├── Exam Store → Question & answers
├── Proctoring Store → Security monitoring
├── Chat Store → Messages
└── UI Store → Interface state
```

---

## 🔧 Installation & Setup

### Step 1: Environment Setup

```bash
# Create .env file
cat > .env << EOF
# API URLs
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=http://localhost:5000

# AI Configuration
VITE_OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxx

# Server Configuration
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/exam_db
JWT_SECRET=your_jwt_secret_key
EOF
```

### Step 2: Install Dependencies

```bash
# Frontend dependencies
npm install

# Additional packages you might need:
npm install jspdf pdfkit
npm install @tailwindcss/forms @tailwindcss/typography
npm install face-api.js tesseract.js
```

### Step 3: Database Setup (Optional)

For production, set up PostgreSQL:

```sql
-- Create database
CREATE DATABASE ai_exam_system;

-- Run migrations (create migration files)
-- See project documentation for complete schema
```

### Step 4: Run Development Server

```bash
# Terminal 1: Backend
npm run server

# Terminal 2: Frontend
npm run dev

# Or both at once
npm run dev:all
```

---

## 💻 Development Guide

### Project Structure Details

#### Creating New Routes

1. **Add page file**: `src/pages/NewPage.tsx`
2. **Update App.tsx** with new route
3. **Add store** if needed: `src/store/newStore.ts`
4. **Link from navigation**

#### Creating New Components

```typescript
// src/components/NewComponent.tsx
import React from 'react';
import clsx from 'clsx';

interface NewComponentProps {
  title: string;
  onClick?: () => void;
}

export default function NewComponent({ title, onClick }: NewComponentProps) {
  return (
    <div className="p-4 rounded-lg bg-white shadow-md">
      {title}
    </div>
  );
}
```

#### Adding State Management

```typescript
// src/store/newStore.ts
import create from 'zustand';

interface NewState {
  data: any[];
  loading: boolean;
  
  fetchData: () => Promise<void>;
}

export const useNewStore = create<NewState>((set) => ({
  data: [],
  loading: false,
  
  fetchData: async () => {
    set({ loading: true });
    try {
      // Fetch logic
    } finally {
      set({ loading: false });
    }
  },
}));
```

#### Creating Custom Hooks

```typescript
// src/hooks/useNew.ts
import { useEffect, useState } from 'react';

export const useNew = () => {
  const [state, setState] = useState(null);
  
  useEffect(() => {
    // Hook logic
  }, []);
  
  return { state };
};
```

### Code Style Guidelines

- Use TypeScript for type safety
- Follow React hooks conventions
- Use functional components
- Keep components small and focused
- Use Tailwind CSS classes
- Follow naming conventions:
  - Components: PascalCase
  - Functions: camelCase
  - Types: PascalCase with 'Type' suffix
  - Constants: UPPER_SNAKE_CASE

### Testing Components

```typescript
// src/components/Button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders with children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

---

## 🚢 Deployment Guide

### Build for Production

```bash
# Build frontend
npm run build

# This creates dist/ folder

# Check build size
npm run build -- --report
```

### Docker Deployment

```dockerfile
# Dockerfile
FROM node:18-alpine as builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server ./server

EXPOSE 5000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t ai-exam-system .
docker run -p 5000:5000 -p 3000:3000 ai-exam-system
```

### Vercel Deployment (Frontend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Heroku Deployment (Backend)

```bash
# Create Heroku app
heroku create app-name

# Set environment variables
heroku config:set VITE_OPENAI_API_KEY=xxx

# Deploy
git push heroku main
```

### AWS Deployment

```bash
# Using Elastic Beanstalk
eb init
eb create
eb deploy
```

---

## 📡 API Documentation

### Authentication Endpoints

**POST /api/auth/login**
```json
Request:
{
  "email": "student@example.com",
  "password": "password123"
}

Response:
{
  "user": {
    "id": "user-id",
    "email": "student@example.com",
    "name": "Student Name",
    "role": "student"
  },
  "token": "jwt-token"
}
```

**POST /api/auth/register**
```json
Request:
{
  "name": "Student Name",
  "email": "student@example.com",
  "password": "password123",
  "role": "student"
}

Response:
{
  "user": { ... },
  "token": "jwt-token"
}
```

### Exam Endpoints

**GET /api/exams**
```json
Response: Array of exams with full details
```

**POST /api/exam-attempts**
```json
Request:
{
  "examId": "exam-123"
}

Response:
{
  "id": "attempt-123",
  "examId": "exam-123",
  "studentId": "user-123",
  "status": "in-progress"
}
```

### Complete API List

See API documentation in the main README.md file

---

## 🔒 Security Hardening

### Frontend Security

1. **Environment Variables**
   - Never commit .env files
   - Use environment-specific configs

2. **Input Validation**
```typescript
import Joi from 'joi';

const schema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});
```

3. **XSS Prevention**
```typescript
// Always use textContent for user input
const sanitize = (html: string) => {
  const div = document.createElement('div');
  div.textContent = html;
  return div.innerHTML;
};
```

4. **CSRF Protection**
```typescript
// Already handled by Same-Origin policy with credentials
axios.defaults.withCredentials = true;
```

### Backend Security

1. **Rate Limiting**
```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use('/api/', limiter);
```

2. **Input Sanitization**
```javascript
const sanitizeInput = (input) => {
  return input.trim().replace(/[<>]/g, '');
};
```

3. **Helmet for HTTP headers**
```javascript
import helmet from 'helmet';

app.use(helmet());
```

4. **JWT Verification**
```javascript
const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid token');
  }
};
```

---

## ⚡ Performance Optimization

### Frontend Optimization

1. **Code Splitting**
```typescript
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/student/Dashboard'));

<Suspense fallback={<Loading />}>
  <Dashboard />
</Suspense>
```

2. **Image Optimization**
```typescript
// Use webp format
<img src="image.webp" alt="description" loading="lazy" />
```

3. **Memoization**
```typescript
import { memo } from 'react';

export const QuestionCard = memo(({ question }) => {
  return <div>{question.title}</div>;
});
```

### Backend Optimization

1. **Database Indexing**
```sql
CREATE INDEX idx_exam_id ON exam_attempts(exam_id);
CREATE INDEX idx_student_id ON exam_attempts(student_id);
```

2. **Caching**
```javascript
const cache = new Map();

const getCachedExam = (examId) => {
  if (cache.has(examId)) {
    return cache.get(examId);
  }
  // Fetch and cache
};
```

3. **Query Optimization**
```javascript
// Use select to limit fields
const exam = await Exam.select('id', 'title', 'duration').find(id);
```

---

## 🆘 Troubleshooting

### Common Issues

#### Issue: "Port 5000 already in use"
```bash
# Find and kill process
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=5001 npm run server
```

#### Issue: "Module not found"
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Issue: "WebSocket connection failed"
- Check if backend server is running
- Verify VITE_WS_URL in .env
- Check for CORS errors in console

#### Issue: "Camera permission denied"
- Check browser settings
- Must be HTTPS in production
- Try in Chrome (best support)

#### Issue: "OpenAI API errors"
- Verify API key is correct
- Check API quota
- Verify request format

### Debug Mode

Enable verbose logging:
```bash
# Frontend
VITE_DEBUG=true npm run dev

# Backend
DEBUG=* npm run server
```

### Check Logs

```bash
# Browser console
F12 → Console tab

# Server logs
Check terminal output

# Network tab
F12 → Network to see API calls
```

---

## 📚 Additional Resources

### Documentation
- [React Docs](https://react.dev)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Zustand](https://github.com/pmndrs/zustand)
- [Socket.IO](https://socket.io/docs/)

### Tools
- [Postman](https://www.postman.com/) - API testing
- [VS Code](https://code.visualstudio.com/) - Editor
- [DevTools](https://developer.chrome.com/docs/devtools/) - Debugging

### External APIs
- [OpenAI API](https://platform.openai.com/docs)
- [Stripe](https://stripe.com/docs) - Payments (if needed)

---

## 🎯 Next Steps

1. Set up the database (PostgreSQL)
2. Implement payment integration
3. Add email notifications
4. Set up continuous integration
5. Deploy to production
6. Monitor and optimize
7. Add monitoring and logging
8. Set up backup and recovery

---

## 👥 Team & Support

- **Documentation**: See README.md
- **Issues**: Create GitHub issues
- **Email**: support@aiexamsystem.com
- **Discord**: [Community Link]

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: Production Ready
