CREATE TABLE IF NOT EXISTS "sector" (
	"id" varchar PRIMARY KEY NOT NULL,
	"name" varchar NOT NULL,
	"oss_industry_id" varchar NOT NULL,
	CONSTRAINT "sector_name_unique" UNIQUE("name"),
	CONSTRAINT "sector_oss_industry_id_unique" UNIQUE("oss_industry_id")
);
--> statement-breakpoint
ALTER TABLE "companydata" ADD COLUMN "sector_id" varchar;--> statement-breakpoint
DO $$ BEGIN
 ALTER TABLE "companydata" ADD CONSTRAINT "companydata_sector_id_sector_id_fk" FOREIGN KEY ("sector_id") REFERENCES "public"."sector"("id") ON DELETE no action ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
