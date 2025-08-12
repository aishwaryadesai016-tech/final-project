'use client';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { allCourses } from '@/lib/data';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Heart, UserCircle, Clock, BarChart, CheckCircle, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CourseDetailPage() {
  const params = useParams();
  const { id } = params;
  const course = allCourses.find((c) => c.id === id);

  const { user, addToWatchlist, removeFromWatchlist } = useAuth();
  const isOnWatchlist = user?.watchlist.includes(course?.id || '');

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <AlertTriangle className="w-16 h-16 text-destructive mb-4" />
        <h1 className="text-2xl font-bold">Course Not Found</h1>
        <p className="text-muted-foreground">Sorry, we couldn&apos;t find the course you&apos;re looking for.</p>
        <Button asChild className="mt-4"><a href="/dashboard">Back to Dashboard</a></Button>
      </div>
    );
  }

  const handleWatchlistToggle = () => {
    if (!course) return;
    if (isOnWatchlist) {
      removeFromWatchlist(course.id);
    } else {
      addToWatchlist(course.id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto pb-12">
        <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
                <Card>
                    <div className="relative h-64 w-full rounded-t-lg overflow-hidden">
                        <Image src={course.image} alt={course.title} layout="fill" objectFit="cover" data-ai-hint="course detail" />
                    </div>
                    <CardHeader>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {course.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight">{course.title}</h1>
                        <p className="text-muted-foreground text-lg">{course.description}</p>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={handleWatchlistToggle} size="lg">
                            <Heart className={cn("mr-2 h-5 w-5", isOnWatchlist && 'fill-white')} />
                            {isOnWatchlist ? 'On Your Watchlist' : 'Add to Watchlist'}
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle>About this course</CardTitle></CardHeader>
                    <CardContent>
                        <p className="text-base text-foreground/80">{course.longDescription}</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Syllabus</CardTitle></CardHeader>
                    <CardContent>
                        <Accordion type="single" collapsible className="w-full">
                            {course.syllabus.map((item) => (
                                <AccordionItem key={item.week} value={`item-${item.week}`}>
                                    <AccordionTrigger>
                                        <div className="flex items-center gap-4">
                                            <div className="bg-primary/10 text-primary font-bold rounded-full h-8 w-8 flex items-center justify-center">{item.week}</div>
                                            <span>{item.topic}</span>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="pl-14">
                                        {item.content}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </CardContent>
                </Card>
            </div>
            
            <div className="md:col-span-1 space-y-6">
                <Card>
                    <CardHeader><CardTitle>Course Info</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-3">
                            <UserCircle className="h-5 w-5 text-muted-foreground" />
                            <div>
                                <p className="text-sm text-muted-foreground">Instructor</p>
                                <p className="font-medium">{course.instructor}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Clock className="h-5 w-5 text-muted-foreground" />
                            <div>
                                <p className="text-sm text-muted-foreground">Duration</p>
                                <p className="font-medium">{course.duration}</p>
                            </div>
                        </div>
                         <div className="flex items-center gap-3">
                            <BarChart className="h-5 w-5 text-muted-foreground" />
                            <div>
                                <p className="text-sm text-muted-foreground">Level</p>
                                <p className="font-medium">{course.level}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader><CardTitle>Prerequisites</CardTitle></CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                        {course.prerequisites.map((prereq, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                                <span>{prereq}</span>
                            </li>
                        ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
