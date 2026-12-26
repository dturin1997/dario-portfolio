import { procedure, schema } from "../inventory";

export function GET() {
  return new Response(`-- Run in a fresh Oracle test schema with SQL*Plus or SQLcl.
${schema}

${procedure}

INSERT INTO inventory VALUES ('KB-01', 5);
COMMIT;
EXEC reserve_stock('order-A', 'KB-01', 3);
SELECT * FROM inventory;
-- In another session, run EXEC reserve_stock('order-B', 'KB-01', 4);
-- Back in the first session, run COMMIT or ROLLBACK to release the lock.
`, { headers: {
    "Content-Type": "text/plain; charset=utf-8",
    "Content-Disposition": 'attachment; filename="inventory.sql"',
  } });
}
