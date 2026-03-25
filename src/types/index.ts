export interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'proctor' | 'admin';
  avatar?: string;
  createdAt: Date;
}

export interface Question {
  id: string;
  examId: string;
  type: 'multiple-choice' | 'short-answer' | 'essay' | 'code';
  question: string;
  options?: string[];
  correctAnswer?: string;
  explanation?: string;
  points: number;
  difficulty: 'easy' | 'medium' | 'hard';
  order: number;
  timeLimit?: number;
  attachments?: string[];
}

export interface StudentAnswer {
  questionId: string;
  answer: string;
  attachments?: string[];
  flaggedForReview: boolean;
  timeSpent: number;
  gptAnalysis?: string;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  studentId: string;
  answers: StudentAnswer[];
  startTime: Date;
  endTime?: Date;
  status: 'not-started' | 'in-progress' | 'submitted' | 'completed';
  score?: number;
  aiAnalysis?: string;
  proctorNotes?: string;
  suspiciousActivities?: SuspiciousActivity[];
}

export interface SuspiciousActivity {
  type: 'tab-switch' | 'window-blur' | 'face-detection-lost' | 'unusual-behavior';
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
  description: string;
}

export interface Exam {
  id: string;
  title: string;
  description: string;
  subject: string;
  duration: number;
  totalPoints: number;
  questions: Question[];
  createdBy: string;
  createdAt: Date;
  startDate: Date;
  endDate: Date;
  passingScore: number;
  negative_marking?: number;
  showResultsImmediately: boolean;
  requiresProctoring: boolean;
  allowReview: boolean;
  visibleTo?: string[];
}

export interface Result {
  id: string;
  examAttemptId: string;
  score: number;
  percentage: number;
  grade: string;
  status: 'pass' | 'fail';
  submittedAt: Date;
  reviewedAt?: Date;
  aiAnalysis: {
    strengths: string[];
    weaknesses: string[];
    recommendations: string[];
    topicAnalysis: {
      topic: string;
      percentage: number;
    }[];
  };
  proctorReview?: {
    reviewed: boolean;
    reviewedBy: string;
    reviewedAt: Date;
    violations: SuspiciousActivity[];
    verdict: 'pass' | 'fail' | 'under-review';
    remarks: string;
  };
}

export interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  senderName: string;
  senderRole: 'student' | 'proctor' | 'ai';
  message: string;
  timestamp: Date;
  isAIResponse?: boolean;
  attachments?: string[];
}

export interface ProctoringSession {
  id: string;
  examAttemptId: string;
  proctorId: string;
  studentId: string;
  startTime: Date;
  endTime?: Date;
  status: 'active' | 'paused' | 'ended';
  recordingUrl?: string;
  activities: ProctoringActivity[];
}

export interface ProctoringActivity {
  id: string;
  type: 'screen-capture' | 'face-detection' | 'behavior-analysis' | 'keylog' | 'note';
  timestamp: Date;
  data: any;
  flagged: boolean;
}

export interface AIAnalysisResult {
  overallAssessment: string;
  styleAnalysis: {
    clarity: number;
    accuracy: number;
    completeness: number;
  };
  conceptualUnderstanding: string[];
  areasForImprovement: string[];
  suggestedLinks?: string[];
}

export interface NotificationData {
  id: string;
  userId: string;
  type: 'exam-reminder' | 'result-published' | 'proctoring-alert' | 'system-message';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
}
