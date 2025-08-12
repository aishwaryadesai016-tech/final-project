'use server';

/**
 * @fileOverview Recommends computer science courses based on user interests, past completed courses, and ratings.
 *
 * - recommendCourses - A function that handles the course recommendation process.
 * - RecommendCoursesInput - The input type for the recommendCourses function.
 * - RecommendCoursesOutput - The return type for the recommendCourses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { allCourses } from '@/lib/data';

const RecommendCoursesInputSchema = z.object({
  interests: z.array(z.string()).describe('List of user interests in computer science.'),
  completedCourses: z
    .array(
      z.object({
        courseName: z.string(),
        rating: z.number().min(1).max(5).describe('User rating for the course (1-5).'),
      })
    )
    .describe('List of completed courses with user ratings.'),
});
export type RecommendCoursesInput = z.infer<typeof RecommendCoursesInputSchema>;

const RecommendCoursesOutputSchema = z.object({
  recommendedCourses: z.array(z.string()).describe('List of recommended course names.'),
});
export type RecommendCoursesOutput = z.infer<typeof RecommendCoursesOutputSchema>;

export async function recommendCourses(input: RecommendCoursesInput): Promise<RecommendCoursesOutput> {
  return recommendCoursesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendCoursesPrompt',
  input: {
    schema: z.object({
      interests: z.array(z.string()),
      completedCourses: z.array(z.object({ courseName: z.string(), rating: z.number() })),
      allCourses: z.string(),
    }),
  },
  output: {schema: RecommendCoursesOutputSchema},
  prompt: `You are an expert computer science course recommender. Your goal is to suggest the next courses a student should take.

Here is the full catalog of available courses:
{{{allCourses}}}

Here is the user's information:
User Interests: {{interests}}
Completed Courses and Ratings:
{{#each completedCourses}}
- {{this.courseName}} (Rating: {{this.rating}})
{{/each}}

Based on the user's interests and their completed courses, recommend the next set of relevant courses from the catalog.
A good recommendation is a course where the user has completed the prerequisites. For example, if a user has completed "Introduction to Python Programming", you should recommend "Machine Learning Foundations" because Python is a prerequisite.
Do not recommend courses that the user has already completed.
Only respond with the course names from the catalog.
`,
});

const recommendCoursesFlow = ai.defineFlow(
  {
    name: 'recommendCoursesFlow',
    inputSchema: RecommendCoursesInputSchema,
    outputSchema: RecommendCoursesOutputSchema,
  },
  async input => {
    const {output} = await prompt({
      ...input,
      allCourses: JSON.stringify(
        allCourses.map(c => ({ title: c.title, prerequisites: c.prerequisites, tags: c.tags })), 
        null, 
        2
      ),
    });
    return output!;
  }
);
