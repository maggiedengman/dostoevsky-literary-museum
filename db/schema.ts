import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const readerMessages = sqliteTable("reader_messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  content: text("content").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
});
