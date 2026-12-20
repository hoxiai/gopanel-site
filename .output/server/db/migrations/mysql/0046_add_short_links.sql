CREATE TABLE IF NOT EXISTS `short_links` (
  `id` int AUTO_INCREMENT NOT NULL,
  `slug` varchar(64) NOT NULL,
  `title` varchar(191) NOT NULL DEFAULT '',
  `target_url` text NOT NULL,
  `group_name` varchar(64) NOT NULL DEFAULT '',
  `description` text,
  `redirect_code` int NOT NULL DEFAULT 302,
  `pass_query` boolean NOT NULL DEFAULT false,
  `referrer_policy` varchar(64) NOT NULL DEFAULT 'no-referrer-when-downgrade',
  `is_active` boolean NOT NULL DEFAULT true,
  `expires_at` timestamp NULL,
  `total_clicks` int NOT NULL DEFAULT 0,
  `valid_clicks` int NOT NULL DEFAULT 0,
  `last_clicked_at` timestamp NULL,
  `created_by_admin_id` int,
  `created_at` timestamp NOT NULL DEFAULT (now()),
  `updated_at` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `short_links_id` PRIMARY KEY(`id`),
  CONSTRAINT `short_links_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE INDEX `short_links_group_active_idx` ON `short_links` (`group_name`,`is_active`);
--> statement-breakpoint
CREATE INDEX `short_links_created_at_idx` ON `short_links` (`created_at`);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `short_link_clicks` (
  `id` int AUTO_INCREMENT NOT NULL,
  `link_id` int NOT NULL,
  `slug` varchar(64) NOT NULL,
  `visitor_id` varchar(128),
  `user_id` int,
  `ip` varchar(64),
  `country` varchar(16),
  `region` varchar(128),
  `city` varchar(128),
  `device_type` varchar(32),
  `browser` varchar(64),
  `os` varchar(64),
  `user_agent` text,
  `referer` text,
  `referer_host` varchar(191),
  `placement` varchar(128),
  `utm_source` varchar(128),
  `utm_medium` varchar(128),
  `utm_campaign` varchar(128),
  `query_string` text,
  `is_bot` boolean NOT NULL DEFAULT false,
  `bot_name` varchar(64),
  `created_at` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `short_link_clicks_id` PRIMARY KEY(`id`),
  CONSTRAINT `short_link_clicks_link_id_short_links_id_fk` FOREIGN KEY (`link_id`) REFERENCES `short_links`(`id`) ON DELETE cascade ON UPDATE no action,
  CONSTRAINT `short_link_clicks_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action
);
--> statement-breakpoint
CREATE INDEX `short_link_clicks_link_created_idx` ON `short_link_clicks` (`link_id`,`created_at`);
--> statement-breakpoint
CREATE INDEX `short_link_clicks_created_at_idx` ON `short_link_clicks` (`created_at`);
--> statement-breakpoint
CREATE INDEX `short_link_clicks_link_bot_created_idx` ON `short_link_clicks` (`link_id`,`is_bot`,`created_at`);
--> statement-breakpoint
CREATE INDEX `short_link_clicks_visitor_idx` ON `short_link_clicks` (`visitor_id`);
