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
  prompt: `You are an expert computer science course recommender using a content-based filtering approach. Your goal is to suggest courses to a student based on the content and attributes of courses they have previously completed and liked.

Here is the full catalog of available courses with their descriptions and tags:
{{{allCourses}}}

Here is the user's information:
User Interests: {{interests}}
Completed Courses and Ratings:
{{#each completedCourses}}
- {{this.courseName}} (Rating: {{this.rating}})
{{/each}}

Analyze the content (tags, descriptions) of the courses the user has completed, especially those with high ratings (4 or 5).
Based on this analysis, recommend other courses from the catalog that have similar content and attributes.
Also, consider the user's stated interests.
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
        allCourses.map(c => ({ title: c.title, description: c.description, prerequisites: c.prerequisites, tags: c.tags })), 
        null, 
        2
      ),
    });
    return output!;
  }
);
