CREATE TABLE email_routes (id text PRIMARY KEY, enabled boolean NOT NULL, credential text NOT NULL, revision text NOT NULL);
--> statement-breakpoint
CREATE TABLE email_suppressions (id text PRIMARY KEY, reason text NOT NULL, created_at timestamptz NOT NULL);
--> statement-breakpoint
ALTER TABLE email_logs ADD COLUMN purpose text, ADD COLUMN request_id text UNIQUE,
  ADD COLUMN credential_tag text, ADD COLUMN payload_hash text,
  ADD COLUMN delivery_status text, ADD COLUMN check_after timestamptz;
--> statement-breakpoint
CREATE INDEX email_logs_check_after_idx ON email_logs(check_after);
--> statement-breakpoint
ALTER TABLE newsletter_subscribers ADD COLUMN confirmation_hash text UNIQUE, ADD COLUMN confirmation_sent_at timestamptz;
