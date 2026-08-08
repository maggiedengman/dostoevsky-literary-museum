import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const readerMessages = sqliteTable("reader_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  content: text("content").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
}, (table) => [index("idx_reader_messages_created_at").on(table.createdAt)]);

export const curatorUpdates = sqliteTable("curator_updates", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  category: text("category").notNull(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  eventDate: text("event_date").notNull(),
  url: text("url").notNull(),
  published: integer("published", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
}, (table) => [index("idx_curator_updates_published_created_at").on(table.published, table.createdAt)]);
