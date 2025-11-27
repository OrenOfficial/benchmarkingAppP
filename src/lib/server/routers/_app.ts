import { computersRouter } from "./computers";
import { meat as giveItToMeRaw } from "./meat";
import { router } from "@/lib/server/trpc";

export const appRouter = router({
	giveMeTheMeat: giveItToMeRaw,
});

export type AppRouter = typeof appRouter;
