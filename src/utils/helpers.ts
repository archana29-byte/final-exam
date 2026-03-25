import { format, formatDistanceToNow } from 'date-fns';

export const formatDate = (date: Date | string): string => {
  return format(new Date(date), 'MMM dd, yyyy h:mm a');
};

export const formatDateShort = (date: Date | string): string => {
  return format(new Date(date), 'MMM dd, yyyy');
};

export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const timeAgo = (date: Date | string): string => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

export const calculatePercentage = (score: number, total: number): number => {
  return Math.round((score / total) * 100);
};

export const getGrade = (percentage: number, gradeScale: any = {}): string => {
  const scale = {
    A: 90,
    B: 80,
    C: 70,
    D: 60,
    F: 0,
    ...gradeScale,
  };

  if (percentage >= scale.A) return 'A';
  if (percentage >= scale.B) return 'B';
  if (percentage >= scale.C) return 'C';
  if (percentage >= scale.D) return 'D';
  return 'F';
};

export const calculateScore = (
  totalPoints: number,
  maxPoints: number,
  negativeMarking?: number
): number => {
  let score = (totalPoints / maxPoints) * 100;
  if (negativeMarking) {
    score -= negativeMarking;
  }
  return Math.max(0, Math.round(score * 100) / 100);
};

export const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export const parseJwt = (token: string): any => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Error parsing JWT:', error);
    return null;
  }
};

export const isTokenExpired = (token: string): boolean => {
  const decoded = parseJwt(token);
  if (!decoded || !decoded.exp) return true;
  return decoded.exp * 1000 < Date.now();
};

export const sanitizeHtml = (html: string): string => {
  const div = document.createElement('div');
  div.textContent = html;
  return div.innerHTML;
};

export const truncateText = (text: string, length: number): string => {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
};

export const retryAsync = async <T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  delay: number = 1000
): Promise<T> => {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxAttempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, delay * attempt));
    }
  }
  throw new Error('Max attempts reached');
};
