import { sqliteTable, text, integer, unique } from "drizzle-orm/sqlite-core";
export const receipts = sqliteTable(
  "receipts",
  {
    id: text("id").primaryKey(),
    desk: text("desk").notNull(),
    kind: text("kind").notNull(),
    pass: text("pass").notNull(),
    workshop: integer("workshop").notNull(),
    stamp: integer("stamp").notNull(),
  },
  (t) => [unique().on(t.desk, t.kind, t.pass)],
);
