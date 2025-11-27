import { neon, Pool, type NeonQueryFunction } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema/auth";

export const sql = neon(process.env.DATABASE_URL ?? "");
export const db = drizzle(sql, { schema });

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
