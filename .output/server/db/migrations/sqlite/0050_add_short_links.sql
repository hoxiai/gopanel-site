CREATE TABLE IF NOT EXISTS `short_links` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `slug` text NOT NULL,
  `title` text DEFAULT '' NOT NULL,
  `target_url` text NOT NULL,
  `group_name` text DEFAULT '' NOT NULL,
  `description` text,
  `redirect_code` integer DEFAULT 302 NOT NULL,
  `pass_query` integer DEFAULT false NOT NULL,
  `referrer_policy` text DEFAULT 'no-referrer-when-downgrade' NOT NULL,
  `is_active` integer DEFAULT true NOT NULL,
  `expires_at` integer,
  `total_clicks` integer DEFAULT 0 NOT NULL,
  `valid_clicks` integer DEFAULT 0 NOT NULL,
  `last_clicked_at` integer,
  `created_by_admin_id` integer,
  `created_at` integer DEFAULT (unixepoch()) NOT NULL,
  `updated_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `short_links_slug_unique` ON `short_links` (`slug`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `short_links_group_active_idx` ON `short_links` (`group_name`,`is_active`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `short_links_created_at_idx` ON `short_links` (`created_at`);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `short_link_clicks` (
  `id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  `link_id` integer NOT NULL,
  `slug` text NOT NULL,
  `visitor_id` text,
  `user_id` integer,
  `ip` text,
  `country` text,
  `region` text,
  `city` text,
  `device_type` text,
  `browser` text,
  `os` text,
  `user_agent` text,
  `referer` text,
  `referer_host` text,
  `placement` text,
  `utm_source` text,
  `utm_medium` text,
  `utm_campaign` text,
  `query_string` text,
  `is_bot` integer DEFAULT false NOT NULL,
  `bot_name` text,
  `created_at` integer DEFAULT (unixepoch()) NOT NULL,
  FOREIGN KEY (`link_id`) REFERENCES `short_links`(`id`) ON UPDATE no action ON DELETE cascade,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `short_link_clicks_link_created_idx` ON `short_link_clicks` (`link_id`,`created_at`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `short_link_clicks_created_at_idx` ON `short_link_clicks` (`created_at`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `short_link_clicks_link_bot_created_idx` ON `short_link_clicks` (`link_id`,`is_bot`,`created_at`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `short_link_clicks_visitor_idx` ON `short_link_clicks` (`visitor_id`);
