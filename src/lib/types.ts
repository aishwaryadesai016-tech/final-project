export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  instructor: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites: string[];
  syllabus: { week: number; topic: string; content: string }[];
  tags: string[];
  image: string;
}

export interface CompletedCourse {
  courseName: string;
  rating: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  interests: string[];
  watchlist: string[]; // array of course IDs
  completedCourses: CompletedCourse[];
}
