import { defineConfig } from "drizzle-kit";

export default defineConfig({
	dialect: "postgresql", // "mysql" | "sqlite" | "postgresql"
	schema: "./src/lib/db/schema",
	out: "./src/lib/db/migrations",
	dbCredentials: {
		url: process.env.DATABASE_URL ?? "",
	},
	strict: true,
	verbose: true,
});
