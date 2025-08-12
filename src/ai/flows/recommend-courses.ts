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
  input: {schema: RecommendCoursesInputSchema},
  output: {schema: RecommendCoursesOutputSchema},
  prompt: `You are an expert computer science course recommender.

Based on the user's interests and past completed courses with their ratings, recommend relevant courses.

User Interests: {{interests}}
Completed Courses and Ratings: {{#each completedCourses}}- {{this.courseName}} (Rating: {{this.rating}})
{{/each}}

Consider the user's interests and ratings when recommending courses. Only respond with course names. If the user has not completed any courses, recommend courses based on interests only.
`,
});

const recommendCoursesFlow = ai.defineFlow(
  {
    name: 'recommendCoursesFlow',
    inputSchema: RecommendCoursesInputSchema,
    outputSchema: RecommendCoursesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
