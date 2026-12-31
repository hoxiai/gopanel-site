-- 后台看板、统计洞察、订单与客户/会员列表高频查询性能索引
CREATE INDEX `orders_created_at_idx` ON `orders` (`created_at`);
--> statement-breakpoint
CREATE INDEX `orders_pay_status_paid_at_idx` ON `orders` (`pay_status`(32), `paid_at`);
--> statement-breakpoint
CREATE INDEX `orders_user_id_idx` ON `orders` (`user_id`);
--> statement-breakpoint
CREATE INDEX `orders_visitor_id_idx` ON `orders` (`visitor_id`(191));
--> statement-breakpoint
CREATE INDEX `orders_contact_email_idx` ON `orders` (`contact_email`(191));
--> statement-breakpoint
CREATE INDEX `users_created_at_idx` ON `users` (`created_at`);
--> statement-breakpoint
CREATE INDEX `promo_commissions_created_at_idx` ON `promo_commissions` (`created_at`);
--> statement-breakpoint
CREATE INDEX `visitor_profiles_first_seen_at_idx` ON `visitor_profiles` (`first_seen_at`);
