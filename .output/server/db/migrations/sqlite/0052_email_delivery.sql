CREATE TABLE email_routes (id text PRIMARY KEY NOT NULL, enabled integer NOT NULL, credential text NOT NULL, revision text NOT NULL);
--> statement-breakpoint
CREATE TABLE email_suppressions (id text PRIMARY KEY NOT NULL, reason text NOT NULL, created_at integer NOT NULL);
--> statement-breakpoint
ALTER TABLE email_logs ADD COLUMN purpose text;
--> statement-breakpoint
ALTER TABLE email_logs ADD COLUMN request_id text;
--> statement-breakpoint
ALTER TABLE email_logs ADD COLUMN credential_tag text;
--> statement-breakpoint
ALTER TABLE email_logs ADD COLUMN payload_hash text;
--> statement-breakpoint
ALTER TABLE email_logs ADD COLUMN delivery_status text;
--> statement-breakpoint
ALTER TABLE email_logs ADD COLUMN check_after integer;
--> statement-breakpoint
CREATE UNIQUE INDEX email_logs_request_id_unique ON email_logs(request_id);
--> statement-breakpoint
CREATE INDEX email_logs_check_after_idx ON email_logs(check_after);
--> statement-breakpoint
ALTER TABLE newsletter_subscribers ADD COLUMN confirmation_hash text;
--> statement-breakpoint
ALTER TABLE newsletter_subscribers ADD COLUMN confirmation_sent_at integer;
--> statement-breakpoint
CREATE UNIQUE INDEX newsletter_subscribers_confirmation_hash_unique ON newsletter_subscribers(confirmation_hash);
