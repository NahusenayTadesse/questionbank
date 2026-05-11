import { integer, sqliteTable, text, index } from 'drizzle-orm/sqlite-core';
import { sql } from 'drizzle-orm';


export const questions = sqliteTable('questions', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  grade: text('grade'),
  subject: text('subject'),
  chapter: text('chapter'),
  subChapter: text('sub_chapter'),
  questionNumber: integer('question_number'),
  question: text('question'),
  title: text('title'),
  choiceA: text('choice_a'),
  choiceB: text('choice_b'),
  choiceC: text('choice_c'),
  choiceD: text('choice_d'),
  answer: text('answer'),
  explanation: text('explanation'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
			.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
			.notNull(),
		updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
			.$onUpdate(() => /* @__PURE__ */ new Date())
			.notNull()

}, (table) => ({
  subjectIdx: index('subject_idx').on(table.subject),
  gradeIdx: index('grade_idx').on(table.grade),
}));

export *  from './auth.schema';
