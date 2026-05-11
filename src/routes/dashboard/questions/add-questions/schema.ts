import { z } from 'zod/v4';

// export const add = z.object({
// 	name: z.string('Name is Required').min(2).max(100),
// 	email: z.email('Email is Required'),
// 	password: z.string('Password is required!'),
// 	role: z.number('Role is required!')
// });



// Schema for the individual question details within the array
const QuestionDetailSchema = z.object({

  subject: z.string().nullable(),
  chapter: z.string().nullable(),
  subChapter: z.string().nullable(),
  questionNumber: z.number().nullable(),
  question: z.string().nullable(),
  title: z.string().nullable(),
  choiceA: z.string().nullable(),
  choiceB: z.string().nullable(),
  choiceC: z.string().nullable(),
  choiceD: z.string().nullable(),
  answer: z.string().nullable(),
  explanation: z.string().nullable(),
});

// Main schema
export const add = z.object({
  grade: z.string(
     "Grade is required"
  ),
  questionsrow: z.array(QuestionDetailSchema)
});

// Type inference
export type QuestionRow = z.infer<typeof add>;
