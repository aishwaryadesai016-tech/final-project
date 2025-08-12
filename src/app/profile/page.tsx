'use client';
import { useAuth } from '@/hooks/useAuth';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { availableInterests, allCourses } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CompletedCourse } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StarRating } from '@/components/shared/StarRating';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';

const interestsSchema = z.object({
  interests: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one interest.",
  }),
});

function InterestsForm() {
    const { user, updateInterests } = useAuth();
    const form = useForm<z.infer<typeof interestsSchema>>({
        resolver: zodResolver(interestsSchema),
        defaultValues: {
            interests: user?.interests || [],
        },
    });

    function onSubmit(data: z.infer<typeof interestsSchema>) {
        updateInterests(data.interests);
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="interests"
              render={() => (
                <FormItem>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {availableInterests.map((interest) => (
                    <FormField
                      key={interest}
                      control={form.control}
                      name="interests"
                      render={({ field }) => {
                        return (
                          <FormItem
                            key={interest}
                            className="flex flex-row items-start space-x-3 space-y-0"
                          >
                            <FormControl>
                              <Checkbox
                                checked={field.value?.includes(interest)}
                                onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...field.value, interest])
                                    : field.onChange(
                                        field.value?.filter(
                                          (value) => value !== interest
                                        )
                                      );
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal text-sm">
                              {interest}
                            </FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                  ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Save Changes</Button>
            </form>
        </Form>
    );
}

const completedCourseSchema = z.object({
    courseName: z.string().min(1, { message: "Please select a course." }),
    rating: z.number().min(1).max(5),
});

function CompletedCoursesForm() {
    const { user, addCompletedCourse, updateCompletedCourse } = useAuth();
    const form = useForm<z.infer<typeof completedCourseSchema>>({
        resolver: zodResolver(completedCourseSchema),
        defaultValues: { courseName: '', rating: 0 },
    });

    const uncompletedCourses = allCourses.filter(
        (course) => !user?.completedCourses.some((c) => c.courseName === course.title)
    );

    function onSubmit(data: z.infer<typeof completedCourseSchema>) {
        addCompletedCourse(data);
        form.reset({ courseName: '', rating: 0 });
    }

    return (
        <div className='space-y-6'>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Add a Completed Course</CardTitle>
                            <CardDescription>Rate courses you've finished to improve your recommendations.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4 md:grid-cols-3">
                            <FormField
                                control={form.control}
                                name="courseName"
                                render={({ field }) => (
                                    <FormItem className="md:col-span-2">
                                        <FormLabel>Course</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a course you have completed" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {uncompletedCourses.map(course => (
                                                    <SelectItem key={course.id} value={course.title}>{course.title}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="rating"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Your Rating</FormLabel>
                                        <FormControl>
                                            <StarRating value={field.value} onValueChange={field.onChange} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </CardContent>
                        <CardContent>
                             <Button type="submit">Add Course</Button>
                        </CardContent>
                    </Card>
                </form>
            </Form>
            
            <Separator />

            <div className="space-y-4">
                <h3 className="text-lg font-medium">Your Rated Courses</h3>
                {user?.completedCourses && user.completedCourses.length > 0 ? (
                    <ul className="space-y-4">
                        {user.completedCourses.map((course) => (
                           <li key={course.courseName} className="flex items-center justify-between p-4 border rounded-lg bg-card">
                                <span className="font-medium">{course.courseName}</span>
                                <StarRating value={course.rating} onValueChange={(rating) => updateCompletedCourse({ ...course, rating })} />
                           </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-muted-foreground">You haven&apos;t rated any courses yet.</p>
                )}
            </div>
        </div>
    );
}

export default function ProfilePage() {
    const { user } = useAuth();
    if (!user) return null;

    return (
        <div className="space-y-6">
            <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="profile">Profile Settings</TabsTrigger>
                    <TabsTrigger value="courses">Completed Courses</TabsTrigger>
                </TabsList>
                <TabsContent value="profile">
                    <Card>
                        <CardHeader>
                            <CardTitle>Your Interests</CardTitle>
                            <CardDescription>Update your interests to refine course recommendations.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <InterestsForm />
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="courses">
                    <CompletedCoursesForm />
                </TabsContent>
            </Tabs>
        </div>
    );
}
