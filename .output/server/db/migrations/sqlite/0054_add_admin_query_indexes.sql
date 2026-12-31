-- 后台看板、统计洞察、订单与客户/会员列表高频查询性能索引
CREATE INDEX IF NOT EXISTS `orders_created_at_idx` ON `orders` (`created_at`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `orders_pay_status_paid_at_idx` ON `orders` (`pay_status`, `paid_at`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `orders_user_id_idx` ON `orders` (`user_id`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `orders_visitor_id_idx` ON `orders` (`visitor_id`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `orders_contact_email_idx` ON `orders` (`contact_email`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `users_created_at_idx` ON `users` (`created_at`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `promo_commissions_created_at_idx` ON `promo_commissions` (`created_at`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `visitor_profiles_first_seen_at_idx` ON `visitor_profiles` (`first_seen_at`);
