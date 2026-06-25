// TypeScript interfaces for Interview Master

export interface Role {
  name: 'ADMIN' | 'USER';
}

export interface User {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  createdAt: string;
  role: Role;
  _count?: { attempts: number };
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface Technology {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  color?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  _count?: {
    topics: number;
    questions: number;
    tests: number;
  };
}

export interface Topic {
  id: string;
  name: string;
  slug: string;
  description?: string;
  technologyId: string;
  technology?: Technology;
  isActive: boolean;
  sortOrder: number;
  _count?: { questions: number };
}

export type Difficulty = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';

export interface QuestionOption {
  id: string;
  questionId: string;
  text: string;
  isCorrect?: boolean;
  sortOrder: number;
}

export interface Question {
  id: string;
  text: string;
  type: 'SINGLE_CORRECT';
  difficulty: Difficulty;
  explanation?: string;
  technologyId: string;
  topicId?: string;
  technology?: Pick<Technology, 'id' | 'name' | 'slug'>;
  topic?: Pick<Topic, 'id' | 'name' | 'slug'>;
  options: QuestionOption[];
}

export interface Test {
  id: string;
  title: string;
  description?: string;
  technologyId: string;
  topicId?: string;
  durationMinutes: number;
  totalQuestions: number;
  passingScore: number;
  technology?: Technology;
  topic?: Topic;
  _count?: { testQuestions: number; attempts: number };
}

export interface AttemptAnswer {
  id: string;
  questionId: string;
  selectedOptionId?: string;
  isCorrect: boolean;
  question: Question;
  selectedOption?: QuestionOption;
}

export interface Attempt {
  id: string;
  userId: string;
  testId: string;
  score: number;
  totalMarks: number;
  isPassed: boolean;
  timeTaken?: number;
  completedAt?: string;
  createdAt: string;
  test: Test;
  attemptAnswers?: AttemptAnswer[];
}

export interface UserProgress {
  id: string;
  userId: string;
  technologyId: string;
  totalAttempted: number;
  totalCorrect: number;
  totalTests: number;
  testsPassed: number;
  lastActivityAt: string;
  technology: Technology;
}

export interface ProgressStats {
  totalTechnologies: number;
  totalTests: number;
  totalPassed: number;
  overallAccuracy: number;
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

export interface PaginatedData<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
