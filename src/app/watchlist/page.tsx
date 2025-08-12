'use client';

import { useAuth } from '@/hooks/useAuth';
import { allCourses } from '@/lib/data';
import { CourseCard } from '@/components/dashboard/CourseCard';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BookMarked } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function WatchlistPage() {
  const { user } = useAuth();
  
  if (!user) {
    return null; // or a loading state
  }

  const watchlistCourses = allCourses.filter(course => user.watchlist.includes(course.id));

  return (
    <div className="space-y-6">
      {watchlistCourses.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-20 bg-card rounded-lg border">
            <BookMarked className="w-16 h-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-semibold">Your Watchlist is Empty</h2>
            <p className="text-muted-foreground mt-2 max-w-md">
                You haven&apos;t added any courses to your watchlist yet. Browse the dashboard to find courses that interest you.
            </p>
            <Button asChild className="mt-6">
                <Link href="/dashboard">Find Courses</Link>
            </Button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {watchlistCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
