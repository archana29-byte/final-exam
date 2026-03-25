import create from 'zustand';
import { Exam, ExamAttempt, StudentAnswer, Question } from '@types/index';

interface ExamState {
  exams: Exam[];
  currentExam: Exam | null;
  currentAttempt: ExamAttempt | null;
  questions: Question[];
  currentQuestionIndex: number;
  answers: Map<string, StudentAnswer>;
  timeRemaining: number;
  isSubmitting: boolean;

  loadExams: () => Promise<void>;
  loadExam: (examId: string) => Promise<void>;
  startExam: (examId: string) => Promise<void>;
  saveAnswer: (questionId: string, answer: StudentAnswer) => void;
  flagQuestion: (questionId: string) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  goToQuestion: (index: number) => void;
  setTimeRemaining: (time: number) => void;
  submitExam: () => Promise<void>;
  clearExamState: () => void;
}

export const useExamStore = create<ExamState>((set, get) => ({
  exams: [],
  currentExam: null,
  currentAttempt: null,
  questions: [],
  currentQuestionIndex: 0,
  answers: new Map(),
  timeRemaining: 0,
  isSubmitting: false,

  loadExams: async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/exams`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const exams = await response.json();
        set({ exams });
      }
    } catch (error) {
      console.error('Failed to load exams:', error);
    }
  },

  loadExam: async (examId: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/exams/${examId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const exam = await response.json();
        set({ currentExam: exam, questions: exam.questions });
      }
    } catch (error) {
      console.error('Failed to load exam:', error);
    }
  },

  startExam: async (examId: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/exam-attempts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ examId }),
      });

      if (response.ok) {
        const attempt = await response.json();
        set({ currentAttempt: attempt, currentQuestionIndex: 0 });
        await get().loadExam(examId);
      }
    } catch (error) {
      console.error('Failed to start exam:', error);
    }
  },

  saveAnswer: (questionId: string, answer: StudentAnswer) => {
    const answers = new Map(get().answers);
    answers.set(questionId, answer);
    set({ answers });
  },

  flagQuestion: (questionId: string) => {
    const answers = new Map(get().answers);
    const answer = answers.get(questionId);
    if (answer) {
      answer.flaggedForReview = !answer.flaggedForReview;
      answers.set(questionId, answer);
      set({ answers });
    }
  },

  nextQuestion: () => {
    const { currentQuestionIndex, questions } = get();
    if (currentQuestionIndex < questions.length - 1) {
      set({ currentQuestionIndex: currentQuestionIndex + 1 });
    }
  },

  previousQuestion: () => {
    const { currentQuestionIndex } = get();
    if (currentQuestionIndex > 0) {
      set({ currentQuestionIndex: currentQuestionIndex - 1 });
    }
  },

  goToQuestion: (index: number) => {
    const { questions } = get();
    if (index >= 0 && index < questions.length) {
      set({ currentQuestionIndex: index });
    }
  },

  setTimeRemaining: (time: number) => {
    set({ timeRemaining: time });
  },

  submitExam: async () => {
    set({ isSubmitting: true });
    try {
      const { currentAttempt, answers } = get();
      if (!currentAttempt) return;

      const token = localStorage.getItem('token');
      const response = await fetch(`${import.meta.env.VITE_API_URL}/exam-attempts/${currentAttempt.id}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ answers: Array.from(answers.values()) }),
      });

      if (response.ok) {
        const result = await response.json();
        set({ currentAttempt: { ...currentAttempt, status: 'submitted' }, isSubmitting: false });
        return result;
      }
    } catch (error) {
      console.error('Failed to submit exam:', error);
      set({ isSubmitting: false });
    }
  },

  clearExamState: () => {
    set({
      currentExam: null,
      currentAttempt: null,
      questions: [],
      currentQuestionIndex: 0,
      answers: new Map(),
      timeRemaining: 0,
    });
  },
}));
