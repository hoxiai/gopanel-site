-- 后台看板、统计洞察、订单与客户/会员列表高频查询性能索引
CREATE INDEX IF NOT EXISTS "orders_created_at_idx" ON "orders" USING btree ("created_at");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "orders_pay_status_paid_at_idx" ON "orders" USING btree ("pay_status", "paid_at");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "orders_user_id_idx" ON "orders" USING btree ("user_id");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "orders_visitor_id_idx" ON "orders" USING btree ("visitor_id");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "orders_contact_email_idx" ON "orders" USING btree ("contact_email");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "users_created_at_idx" ON "users" USING btree ("created_at");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "promo_commissions_created_at_idx" ON "promo_commissions" USING btree ("created_at");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "visitor_profiles_first_seen_at_idx" ON "visitor_profiles" USING btree ("first_seen_at");
