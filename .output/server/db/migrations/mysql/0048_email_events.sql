CREATE INDEX email_logs_message_id_idx ON email_logs(message_id(64));
--> statement-breakpoint
CREATE TABLE email_delivery_events (id varchar(64) PRIMARY KEY, log_id int NOT NULL, kind varchar(32) NOT NULL, occurred_at timestamp NOT NULL,
  FOREIGN KEY (log_id) REFERENCES email_logs(id) ON DELETE CASCADE, INDEX email_delivery_events_log_idx (log_id));
