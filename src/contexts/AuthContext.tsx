"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { User, CompletedCourse } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string) => void;
  logout: () => void;
  signup: (name: string, email: string, interests: string[]) => void;
  updateInterests: (interests: string[]) => void;
  addToWatchlist: (courseId: string) => void;
  removeFromWatchlist: (courseId: string) => void;
  addCompletedCourse: (course: CompletedCourse) => void;
  updateCompletedCourse: (course: CompletedCourse) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data for demonstration
const MOCK_USER: User = {
  id: '1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  interests: ['Artificial Intelligence', 'Web Development'],
  watchlist: ['cs101'],
  completedCourses: [{ courseName: 'Introduction to Python Programming', rating: 4 }],
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // Simulate checking for a logged-in user
    try {
      const storedUser = localStorage.getItem('course-ai-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('course-ai-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (email: string) => {
    setLoading(true);
    // In a real app, you'd fetch user data from a server
    const userData = { ...MOCK_USER, email };
    localStorage.setItem('course-ai-user', JSON.stringify(userData));
    setUser(userData);
    setLoading(false);
    router.push('/dashboard');
    toast({ title: "Login Successful", description: "Welcome back!" });
  };

  const signup = (name: string, email: string, interests: string[]) => {
    setLoading(true);
    const newUser: User = {
      id: Date.now().toString(),
      name,
      email,
      interests,
      watchlist: [],
      completedCourses: [],
    };
    localStorage.setItem('course-ai-user', JSON.stringify(newUser));
    setUser(newUser);
    setLoading(false);
    router.push('/dashboard');
    toast({ title: "Account Created", description: "Welcome to CourseAI!" });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('course-ai-user');
    router.push('/');
    toast({ title: "Logged Out", description: "You have been successfully logged out." });
  };

  const updateUserInStateAndStorage = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('course-ai-user', JSON.stringify(updatedUser));
  };
  
  const updateInterests = (interests: string[]) => {
    if (user) {
      const updatedUser = { ...user, interests };
      updateUserInStateAndStorage(updatedUser);
      toast({ title: "Interests Updated", description: "Your recommendations will be updated." });
    }
  };

  const addToWatchlist = (courseId: string) => {
    if (user && !user.watchlist.includes(courseId)) {
      const updatedUser = { ...user, watchlist: [...user.watchlist, courseId] };
      updateUserInStateAndStorage(updatedUser);
      toast({ title: "Added to Watchlist" });
    }
  };

  const removeFromWatchlist = (courseId: string) => {
    if (user) {
      const updatedUser = { ...user, watchlist: user.watchlist.filter(id => id !== courseId) };
      updateUserInStateAndStorage(updatedUser);
      toast({ title: "Removed from Watchlist" });
    }
  };
  
  const addCompletedCourse = (course: CompletedCourse) => {
    if(user && !user.completedCourses.find(c => c.courseName === course.courseName)) {
      const updatedUser = {...user, completedCourses: [...user.completedCourses, course]};
      updateUserInStateAndStorage(updatedUser);
      toast({ title: "Course Added", description: `${course.courseName} added to your completed list.` });
    }
  };

  const updateCompletedCourse = (course: CompletedCourse) => {
    if(user) {
      const updatedCourses = user.completedCourses.map(c => c.courseName === course.courseName ? course : c);
      const updatedUser = {...user, completedCourses: updatedCourses};
      updateUserInStateAndStorage(updatedUser);
      toast({ title: "Rating Updated", description: `Your rating for ${course.courseName} has been saved.` });
    }
  }


  return (
    <AuthContext.Provider value={{ user, loading, login, logout, signup, updateInterests, addToWatchlist, removeFromWatchlist, addCompletedCourse, updateCompletedCourse }}>
      {children}
    </AuthContext.Provider>
  );
};
