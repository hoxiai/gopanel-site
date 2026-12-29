CREATE INDEX email_logs_message_id_idx ON email_logs(message_id);
--> statement-breakpoint
CREATE TABLE email_delivery_events (id text PRIMARY KEY NOT NULL, log_id integer NOT NULL REFERENCES email_logs(id) ON DELETE CASCADE, kind text NOT NULL, occurred_at integer NOT NULL);
--> statement-breakpoint
CREATE INDEX email_delivery_events_log_idx ON email_delivery_events(log_id);
