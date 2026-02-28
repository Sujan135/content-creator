ALTER TABLE "user" ALTER COLUMN "auth_id" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "user" ADD CONSTRAINT "user_auth_id_auth_id_fkey" FOREIGN KEY ("auth_id") REFERENCES "auth"("id");