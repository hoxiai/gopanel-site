CREATE TABLE IF NOT EXISTS "short_links" (
  "id" serial PRIMARY KEY NOT NULL,
  "slug" text NOT NULL,
  "title" text DEFAULT '' NOT NULL,
  "target_url" text NOT NULL,
  "group_name" text DEFAULT '' NOT NULL,
  "description" text,
  "redirect_code" integer DEFAULT 302 NOT NULL,
  "pass_query" boolean DEFAULT false NOT NULL,
  "referrer_policy" text DEFAULT 'no-referrer-when-downgrade' NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "expires_at" timestamp with time zone,
  "total_clicks" integer DEFAULT 0 NOT NULL,
  "valid_clicks" integer DEFAULT 0 NOT NULL,
  "last_clicked_at" timestamp with time zone,
  "created_by_admin_id" integer,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "short_links_slug_unique" ON "short_links" ("slug");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "short_links_group_active_idx" ON "short_links" ("group_name","is_active");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "short_links_created_at_idx" ON "short_links" ("created_at");
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "short_link_clicks" (
  "id" serial PRIMARY KEY NOT NULL,
  "link_id" integer NOT NULL,
  "slug" text NOT NULL,
  "visitor_id" text,
  "user_id" integer,
  "ip" text,
  "country" text,
  "region" text,
  "city" text,
  "device_type" text,
  "browser" text,
  "os" text,
  "user_agent" text,
  "referer" text,
  "referer_host" text,
  "placement" text,
  "utm_source" text,
  "utm_medium" text,
  "utm_campaign" text,
  "query_string" text,
  "is_bot" boolean DEFAULT false NOT NULL,
  "bot_name" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "short_link_clicks" ADD CONSTRAINT "short_link_clicks_link_id_short_links_id_fk" FOREIGN KEY ("link_id") REFERENCES "public"."short_links"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
  ALTER TABLE "short_link_clicks" ADD CONSTRAINT "short_link_clicks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "short_link_clicks_link_created_idx" ON "short_link_clicks" ("link_id","created_at");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "short_link_clicks_created_at_idx" ON "short_link_clicks" ("created_at");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "short_link_clicks_link_bot_created_idx" ON "short_link_clicks" ("link_id","is_bot","created_at");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "short_link_clicks_visitor_idx" ON "short_link_clicks" ("visitor_id");
