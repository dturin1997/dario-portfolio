import { DatabaseSync } from "node:sqlite";
import { expect, test } from "vitest";
import { schema, debit } from "./inventory";

test("rejects overselling and restores debits on duplicate checkout", () => {
  const db = new DatabaseSync(":memory:");
  try {
    db.exec(schema);
    db.exec("INSERT INTO inventory VALUES ('KB-01', 5)");
    const update = db.prepare(debit);
    const reserve = (qty: number) => update.run({ sku: "KB-01", qty }).changes;
    expect(reserve(3)).toBe(1);
    const insert = db.prepare("INSERT INTO reservations VALUES ('A', 'KB-01', ?)");
    insert.run(3);
    expect(reserve(4)).toBe(0);
    db.exec("SAVEPOINT before_reserve");
    expect(reserve(1)).toBe(1);
    expect(() => insert.run(1)).toThrow(/UNIQUE/);
    db.exec("ROLLBACK TO before_reserve");
    expect(db.prepare("SELECT available FROM inventory").get()?.available).toBe(2);
    expect(() => db.exec("UPDATE inventory SET available = -1")).toThrow(/CHECK/);
  } finally {
    db.close();
  }
});
