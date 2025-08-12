"use client";

import Image from 'next/image';
import Link from 'next/link';
import type { Course } from '@/lib/types';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, ArrowRight } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const { user, addToWatchlist, removeFromWatchlist } = useAuth();
  const isOnWatchlist = user?.watchlist.includes(course.id);

  const handleWatchlistToggle = () => {
    if (isOnWatchlist) {
      removeFromWatchlist(course.id);
    } else {
      addToWatchlist(course.id);
    }
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="p-0">
        <Link href={`/courses/${course.id}`} passHref>
          <div className="relative h-48 w-full">
            <Image
              src={course.image}
              alt={course.title}
              layout="fill"
              objectFit="cover"
              data-ai-hint="course cover"
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-4">
        <CardTitle className="text-lg mb-2">
           <Link href={`/courses/${course.id}`} className="hover:text-primary transition-colors">{course.title}</Link>
        </CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="secondary">{course.level}</Badge>
            {course.tags.slice(0, 2).map(tag => (
                <Badge key={tag} variant="outline">{tag}</Badge>
            ))}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <Link href={`/courses/${course.id}`} passHref>
            <Button variant="link" className="p-0 h-auto text-accent">
                View Details <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
        </Link>
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={handleWatchlistToggle} aria-label="Toggle Watchlist">
                        <Heart className={cn("h-5 w-5", isOnWatchlist ? "text-red-500 fill-red-500" : "text-muted-foreground")} />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>{isOnWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
      </CardFooter>
    </Card>
  );
}
