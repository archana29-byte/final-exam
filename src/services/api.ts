import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class APIClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
    });

    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    this.client.interceptors.response.use(
      (response) => response.data,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        return Promise.reject(error.response?.data || error);
      }
    );
  }

  // Auth endpoints
  async login(email: string, password: string) {
    return this.client.post('/auth/login', { email, password });
  }

  async register(name: string, email: string, password: string, role: string) {
    return this.client.post('/auth/register', { name, email, password, role });
  }

  async logout() {
    return this.client.post('/auth/logout');
  }

  // Exam endpoints
  async getExams() {
    return this.client.get('/exams');
  }

  async getExam(examId: string) {
    return this.client.get(`/exams/${examId}`);
  }

  async createExam(examData: any) {
    return this.client.post('/exams', examData);
  }

  async updateExam(examId: string, examData: any) {
    return this.client.put(`/exams/${examId}`, examData);
  }

  async deleteExam(examId: string) {
    return this.client.delete(`/exams/${examId}`);
  }

  // Exam Attempt endpoints
  async startExamAttempt(examId: string) {
    return this.client.post('/exam-attempts', { examId });
  }

  async getAttempt(attemptId: string) {
    return this.client.get(`/exam-attempts/${attemptId}`);
  }

  async submitAttempt(attemptId: string, answers: any) {
    return this.client.post(`/exam-attempts/${attemptId}/submit`, { answers });
  }

  async getAttemptResults(attemptId: string) {
    return this.client.get(`/exam-attempts/${attemptId}/results`);
  }

  // Results endpoints
  async getResults(examId?: string) {
    const url = examId ? `/results?examId=${examId}` : '/results';
    return this.client.get(url);
  }

  async getResultDetail(resultId: string) {
    return this.client.get(`/results/${resultId}`);
  }

  // AI Proctoring endpoints
  async startProctoringSession(examAttemptId: string) {
    return this.client.post('/proctoring/sessions', { examAttemptId });
  }

  async recordActivity(sessionId: string, activity: any) {
    return this.client.post(`/proctoring/sessions/${sessionId}/activities`, activity);
  }

  async endProctoringSession(sessionId: string) {
    return this.client.post(`/proctoring/sessions/${sessionId}/end`);
  }

  async uploadSnapshot(sessionId: string, snapshot: string) {
    return this.client.post(`/proctoring/snapshots`, { sessionId, snapshot });
  }

  // Chat endpoints
  async getChatMessages(roomId: string) {
    return this.client.get(`/chat/rooms/${roomId}/messages`);
  }

  async sendMessage(roomId: string, message: string, attachments?: string[]) {
    return this.client.post('/chat/messages', { roomId, message, attachments });
  }

  async getAIResponse(context: string) {
    return this.client.post('/chat/ai-response', { context });
  }

  // User endpoints
  async getUserProfile() {
    return this.client.get('/users/profile');
  }

  async updateUserProfile(data: any) {
    return this.client.put('/users/profile', data);
  }

  // Analytics endpoints
  async getStudentAnalytics() {
    return this.client.get('/analytics/student');
  }

  async getExamAnalytics(examId: string) {
    return this.client.get(`/analytics/exams/${examId}`);
  }

  async getClassAnalytics() {
    return this.client.get('/analytics/class');
  }
}

export const apiClient = new APIClient();
