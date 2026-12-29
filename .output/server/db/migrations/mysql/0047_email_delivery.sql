CREATE TABLE email_routes (id varchar(64) PRIMARY KEY, enabled boolean NOT NULL, credential text NOT NULL, revision varchar(64) NOT NULL);
--> statement-breakpoint
CREATE TABLE email_suppressions (id varchar(254) PRIMARY KEY, reason varchar(32) NOT NULL, created_at timestamp NOT NULL);
--> statement-breakpoint
ALTER TABLE email_logs ADD COLUMN purpose varchar(32), ADD COLUMN request_id varchar(96) UNIQUE,
  ADD COLUMN credential_tag varchar(64), ADD COLUMN payload_hash varchar(64),
  ADD COLUMN delivery_status varchar(32), ADD COLUMN check_after timestamp NULL,
  ADD INDEX email_logs_check_after_idx (check_after);
--> statement-breakpoint
ALTER TABLE newsletter_subscribers ADD COLUMN confirmation_hash varchar(64) UNIQUE, ADD COLUMN confirmation_sent_at timestamp NULL;
