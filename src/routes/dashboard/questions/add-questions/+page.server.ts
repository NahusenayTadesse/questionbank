// import { encodeBase32LowerCase } from '@oslojs/encoding';

import type { Actions, PageServerLoad } from '../$types';
import { message, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { add } from './schema';

import { db } from '$lib/server/db';

import { questions } from '$lib/server/db/schema';

export const load: PageServerLoad = async () => {
	const form = await superValidate(zod4(add));


	return { form };
};

const CHUNK_SIZE = 75;

interface QuestionRow {
	subject: string | null;
	chapter: string | null;
	subChapter: string | null;
	questionNumber: number | null;
	question: string | null;
	title: string | null;
	choiceA: string | null;
	choiceB: string | null;
	choiceC: string | null;
	choiceD: string | null;
	answer: string | null;
	explanation: string | null;
}

function chunk<T>(arr: T[], size: number): T[][] {
	const chunks: T[][] = [];
	for (let i = 0; i < arr.length; i += size) {
		chunks.push(arr.slice(i, i + size));
	}
	return chunks;
}

export const actions: Actions = {
  add: async ({ request }) => {
    const form = await superValidate(request, zod4(add));

    console.log(form)


    if (!form.valid) {
      // Stay on the same page and set a flash message
      return message(form, { type: 'error', text: 'Please check your form data.' }, { status: 400 });
    }


    const { grade, questionsrow } = form.data;




    const values = questionsrow.map((r) => ({
      grade: grade ?? null,
      subject: r.subject ?? null,
      chapter: r.chapter ?? null,
      subChapter: r.subChapter ?? null,
      questionNumber: r.questionNumber ?? null,
      question: r.question ?? null,
      title: r.title ?? null,
      choiceA: r.choiceA ?? null,
      choiceB: r.choiceB ?? null,
      choiceC: r.choiceC ?? null,
      choiceD: r.choiceD ?? null,
      answer: r.answer ?? null,
      explanation: r.explanation ?? null,
    }));

    console.log("Vaules: ", values);

    const cleanRows = values.filter(row => {
      // Object.values returns an array of the values;
      // .some() checks if at least one of them is not null/undefined/empty string
      return Object.values(row).some(value => value !== null && value !== '');
    });

    try {
      // Chunked insert to stay within SQLite's variable limit
      for (const batch of chunk(cleanRows, CHUNK_SIZE)) {
        await db.insert(questions).values(batch);
      }
    } catch (err) {
      console.error('Error ', err);
      return message(form, { type: 'error', text: 'Unexpected error. Please try again later.' }, { status: 500 });
    }

    return message(form, { type: 'success', text: 'Questions imported successfully.' });
  }
};
