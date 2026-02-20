import { pgTable, text, timestamp, numeric, varchar, boolean, jsonb } from "drizzle-orm/pg-core";
import { createId } from "@paralleldrive/cuid2";

/**
 * Customers table - stores customer information and Stripe customer ID
 * Only stores essential Stripe identifiers, not duplicate payment data
 */
export const customers = pgTable("customers", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  stripeCustomerId: text("stripe_customer_id").unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/**
 * Orders table - tracks purchases (one-time or subscription)
 * Stores only essential Stripe identifiers for reference
 */
export const orders = pgTable("orders", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  customerId: text("customer_id")
    .notNull()
    .references(() => customers.id, { onDelete: "cascade" }),
  productId: varchar("product_id", { length: 50 }).notNull(), // e.g., 'basic-onetime', 'bundle-monthly'
  productName: varchar("product_name", { length: 255 }).notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(), // in cents
  currency: varchar("currency", { length: 3 }).notNull().default("usd"),
  type: varchar("type", { length: 20 }).notNull(), // 'one-time' or 'subscription'
  
  // Stripe identifiers only
  stripePaymentIntentId: text("stripe_payment_intent_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  stripeInvoiceId: text("stripe_invoice_id"),
  
  // Order status
  status: varchar("status", { length: 20 }).notNull().default("pending"), // pending, completed, failed, refunded
  
  // Metadata for business logic
  metadata: jsonb("metadata"), // Can store custom data like user preferences
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/**
 * Subscriptions table - tracks active subscriptions
 * Stores only the Stripe subscription ID and status
 */
export const subscriptions = pgTable("subscriptions", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  customerId: text("customer_id")
    .notNull()
    .references(() => customers.id, { onDelete: "cascade" }),
  orderId: text("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  
  // Stripe subscription ID - the single source of truth
  stripeSubscriptionId: text("stripe_subscription_id").notNull().unique(),
  
  // Subscription status
  status: varchar("status", { length: 20 }).notNull().default("active"), // active, paused, canceled, past_due
  
  // Product info for reference
  productId: varchar("product_id", { length: 50 }).notNull(),
  productName: varchar("product_name", { length: 255 }).notNull(),
  
  // Billing cycle info
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  
  // Cancellation info
  canceledAt: timestamp("canceled_at"),
  cancelReason: text("cancel_reason"),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/**
 * Email campaigns table - for tracking marketing emails sent
 */
export const emailCampaigns = pgTable("email_campaigns", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  name: varchar("name", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  content: text("content").notNull(),
  type: varchar("type", { length: 50 }).notNull(), // 'announcement', 'offer', 'welcome', etc.
  
  // Targeting
  targetAudience: varchar("target_audience", { length: 50 }), // 'all', 'basic', 'professional', 'bundle'
  
  // Status
  status: varchar("status", { length: 20 }).notNull().default("draft"), // draft, scheduled, sent
  scheduledFor: timestamp("scheduled_for"),
  sentAt: timestamp("sent_at"),
  
  // Stats
  recipientCount: numeric("recipient_count", { precision: 10, scale: 0 }).default('0'),
  openCount: numeric("open_count", { precision: 10, scale: 0 }).default('0'),
  clickCount: numeric("click_count", { precision: 10, scale: 0 }).default('0'),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/**
 * Email logs table - tracks individual email sends
 */
export const emailLogs = pgTable("email_logs", {
  id: text("id").primaryKey().$defaultFn(() => createId()),
  campaignId: text("campaign_id")
    .notNull()
    .references(() => emailCampaigns.id, { onDelete: "cascade" }),
  customerId: text("customer_id")
    .notNull()
    .references(() => customers.id, { onDelete: "cascade" }),
  
  email: varchar("email", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  
  // Delivery status
  status: varchar("status", { length: 20 }).notNull().default("pending"), // pending, sent, failed, bounced
  errorMessage: text("error_message"),
  
  // Engagement tracking
  opened: boolean("opened").default(false),
  openedAt: timestamp("opened_at"),
  clicked: boolean("clicked").default(false),
  clickedAt: timestamp("clicked_at"),
  
  sentAt: timestamp("sent_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Customer = typeof customers.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type Subscription = typeof subscriptions.$inferSelect;
export type EmailCampaign = typeof emailCampaigns.$inferSelect;
export type EmailLog = typeof emailLogs.$inferSelect;
