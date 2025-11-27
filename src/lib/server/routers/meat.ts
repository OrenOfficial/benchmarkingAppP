import { companydata } from "@/lib/db/schema/auth";
import { publicProcedure, router } from "@/lib/server/trpc";
import { inArray } from "drizzle-orm";
import { z } from "zod";

export const meat = router({
	getTheMeat: publicProcedure
		.input(
			z.object({
				ids: z.array(z.string()),
			}),
		)
		.mutation(async ({ ctx, input }) => {
			const data = await ctx.db
				.select()
				.from(companydata)
				.where(inArray(companydata.id, input.ids));
			return data;
		}),
});
