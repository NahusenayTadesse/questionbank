import { db } from '$lib/server/db';
import { eq, sql } from 'drizzle-orm';
import type { PageServerLoad } from './$types';
import { questions} from '$lib/server/db/schema';

export const load: PageServerLoad = async () => {
	const userList = await db.select().from(questions)

	return {
		userList
	};
};
