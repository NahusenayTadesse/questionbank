import { db } from '$lib/server/db';
import type { PageServerLoad } from './$types';
import { and, eq, SQL, isNotNull } from 'drizzle-orm';
import { questions} from '$lib/server/db/schema';

export const load: PageServerLoad = async ({ url }) => {
  const grade = url.searchParams.get('grade');
  const subject = url.searchParams.get('subject');

  // 1. Create an array of conditions
  const filters: (SQL | undefined)[] = [];

  if (grade) {
    filters.push(eq(questions.grade, grade));
  }

  if (subject) {
    filters.push(eq(questions.subject, subject));
  }

  // 2. Execute the query with the combined filters
  const filteredQuestions = await db
    .select()
    .from(questions)
    .where(and(...filters));

  // 3. (Optional) Also fetch the unique values for your menus
  const [allGrades, allSubjects] = await Promise.all([
    db.selectDistinct({ val: questions.grade }).from(questions).where(isNotNull(questions.grade)),
    db.selectDistinct({ val: questions.subject }).from(questions).where(isNotNull(questions.subject))
  ]);


  return {
    questionsList: filteredQuestions,
    menuData: {
      grades: allGrades.map(g => g.val),
      subjects: allSubjects.map(s => s.val)
    }
  };
};
