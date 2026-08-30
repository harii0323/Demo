// Topic Types
export interface Topic {
  id: number;
  number: number;
  title: string;
  description: string;
  color: string;
  icon: string;
  objectives: string[];
  content: TopicContent;
  quiz: Quiz;
  isCompleted?: boolean;
  progress?: number;
}

export interface TopicContent {
  poster: PosterContent;
  presentation: Slide[];
  mindMap: MindMapNode;
  activity: Activity;
  practicalActivity: PracticalActivity;
  summary: string;
}

export interface PosterContent {
  title: string;
  sections: PosterSection[];
  template: string;
}

export interface PosterSection {
  id: string;
  type: 'text' | 'image' | 'shape' | 'icon';
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize?: number;
  fontWeight?: 'normal' | 'bold' | 'bolder' | 'lighter' | number;
  color?: string;
  backgroundColor?: string;
}

// Presentation Types
export interface Slide {
  id: string;
  title: string;
  content: string;
  type: 'title' | 'content' | 'image' | 'diagram';
  image?: string;
  bullets?: string[];
}

// Mind Map Types
export interface MindMapNode {
  id: string;
  label: string;
  children: MindMapNode[];
  isExpanded?: boolean;
  x?: number;
  y?: number;
}

// Activity Types
export interface Activity {
  id: string;
  type: 'matching' | 'flashcard' | 'dragdrop' | 'fillblank';
  title: string;
  description: string;
  items: ActivityItem[];
  completed?: boolean;
  score?: number;
}

export interface ActivityItem {
  id: string;
  question: string;
  options?: string[];
  correct?: string;
  feedback?: string;
}

// Practical Activity Types
export interface PracticalActivity {
  id: string;
  title: string;
  steps: PracticalStep[];
  template?: object;
  output?: object;
}

export interface PracticalStep {
  id: string;
  title: string;
  description: string;
  instructions: string[];
  example?: string;
}

// Quiz Types
export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  passingScore?: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  feedback: string;
  explanation?: string;
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  answers: (number | null)[];
  score: number;
  percentage: number;
  completed: boolean;
  attemptedAt: Date;
}

// Learning Object Types
export interface LearningObject {
  id: string;
  title: string;
  subject: string;
  objectives: string[];
  content: string;
  activity: string;
  assessment: string;
  references: string[];
  metadata: LearningObjectMetadata;
  createdAt: Date;
  updatedAt: Date;
}

export interface LearningObjectMetadata {
  version: string;
  author: string;
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  reusable: boolean;
  accessible: boolean;
  interoperable: boolean;
}

// User Progress Types
export interface UserProgress {
  userId: string;
  topicId: number;
  completed: boolean;
  lastAccessed: Date;
  completedAt?: Date;
  quizScore?: number;
  activitiesCompleted: number;
  learningObjectsCreated: number;
  postersCreated: number;
  mindMapsCreated: number;
}

// Poster Editor Types
export interface PosterElement {
  id: string;
  type: 'text' | 'image' | 'shape' | 'icon';
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  zIndex?: number;
  fontSize?: number;
  color?: string;
  backgroundColor?: string;
  fontWeight?: string;
  fontStyle?: string;
  layerName?: string;
  visible?: boolean;
}

export interface PosterTemplate {
  id: string;
  name: string;
  width: number;
  height: number;
  elements: PosterElement[];
  backgroundColor: string;
}

// Mind Map Editor Types
export interface MindMapData {
  id: string;
  title: string;
  rootNode: MindMapNode;
  zoom?: number;
  pan?: { x: number; y: number };
}

// Dashboard Types
export interface DashboardStats {
  topicsCompleted: number;
  totalTopics: number;
  averageQuizScore: number;
  activitiesCompleted: number;
  learningObjectsCreated: number;
  postersCreated: number;
  mindMapsCreated: number;
  totalLearningTime: number;
}
