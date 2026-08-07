import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const readerMessages = sqliteTable("reader_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  content: text("content").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
}, (table) => [index("idx_reader_messages_created_at").on(table.createdAt)]);
