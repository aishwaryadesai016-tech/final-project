'use client';
import { recommendCourses } from '@/ai/flows/recommend-courses';
import { useAuth } from '@/hooks/useAuth';
import { useState, useEffect } from 'react';
import { allCourses } from '@/lib/data';
import type { Course } from '@/lib/types';
import { CourseCard } from './CourseCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BookOpenCheck } from 'lucide-react';

export function RecommendedCourses() {
    const { user } = useAuth();
    const [recommendations, setRecommendations] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if(user) {
            const fetchRecommendations = async () => {
                setLoading(true);
                setError(null);
                try {
                    const input = {
                        interests: user.interests,
                        completedCourses: user.completedCourses,
                    };
                    const result = await recommendCourses(input);
                    
                    if (result.recommendedCourses.length === 0) {
                        setRecommendations([]);
                    } else {
                        const recommendedCourseDetails = result.recommendedCourses
                            .map(courseName => allCourses.find(c => c.title.toLowerCase() === courseName.toLowerCase()))
                            .filter((c): c is Course => c !== undefined);
                        setRecommendations(recommendedCourseDetails);
                    }

                } catch (e) {
                    console.error("Failed to get recommendations:", e);
                    setError("Could not fetch recommendations at this time. Please try again later.");
                } finally {
                    setLoading(false);
                }
            };
            fetchRecommendations();
        }
    }, [user]);

    if (loading) {
        return (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex flex-col space-y-3">
                        <Skeleton className="h-[225px] w-full rounded-xl" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                    </div>
                ))}
            </div>
        );
    }
    
    if (error) {
        return (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        );
    }

    if (recommendations.length === 0) {
        return (
            <Alert>
                <BookOpenCheck className="h-4 w-4" />
                <AlertTitle>No Recommendations Yet</AlertTitle>
                <AlertDescription>
                    We couldn&apos;t find any specific recommendations for you right now. Try adding more interests or completed courses in your profile!
                </AlertDescription>
            </Alert>
        );
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {recommendations.map(course => (
                <CourseCard key={course.id} course={course} />
            ))}
        </div>
    );
}
