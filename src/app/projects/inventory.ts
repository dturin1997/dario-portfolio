import type { Project } from "./catalog";

export const schema = `CREATE TABLE inventory (
  sku VARCHAR2(32) PRIMARY KEY,
  available NUMBER(9) NOT NULL CHECK (available >= 0)
);

CREATE TABLE reservations (
  request_id VARCHAR2(64) PRIMARY KEY,
  sku VARCHAR2(32) NOT NULL REFERENCES inventory(sku),
  quantity NUMBER(9) NOT NULL CHECK (quantity > 0)
);

CREATE INDEX reservations_sku_idx ON reservations(sku);`;

export const debit = `UPDATE inventory
  SET available = available - :qty
  WHERE sku = :sku AND available >= :qty`;

export const procedure = `CREATE OR REPLACE PROCEDURE reserve_stock (
  p_request IN reservations.request_id%TYPE,
  p_sku IN inventory.sku%TYPE,
  p_qty IN NUMBER
) AS
BEGIN
  SAVEPOINT before_reserve;
  IF p_qty IS NULL OR p_qty < 1 OR p_qty <> TRUNC(p_qty) THEN
    RAISE_APPLICATION_ERROR(-20001, 'Invalid quantity');
  END IF;

  ${debit.replaceAll(":qty", "p_qty").replaceAll(":sku", "p_sku")};
  IF SQL%ROWCOUNT = 0 THEN
    RAISE_APPLICATION_ERROR(-20002, 'Stock unavailable');
  END IF;

  INSERT INTO reservations (request_id, sku, quantity)
    VALUES (p_request, p_sku, p_qty);
EXCEPTION
  WHEN OTHERS THEN
    ROLLBACK TO before_reserve;
    RAISE;
END;
/`;

export const inventory = {
  slug: "inventory-reservations",
  title: "Inventory reservations",
  category: "Database",
  status: "Design study",
  technologies: ["Oracle SQL", "PL/SQL", "Transactions"],
  overview: "Two shoppers want the last five units. Explore how a conditional update and a rollback protect stock when orders compete or arrive twice.",
  sections: [
    {
      title: "One product, many reservations",
      description: "Each reservation references one SKU. The request ID identifies a checkout attempt across retries. The client must reuse it when retrying the same order.",
      example: { language: "Oracle SQL", code: schema },
    },
    {
      title: "Keep both writes together",
      description: "Checking availability in a separate read can leave two shoppers looking at stale stock. The update instead checks the balance as it writes. If a duplicate ID fails the insert, the savepoint restores the balance. The caller decides when to commit.",
      example: { language: "PL/SQL", code: procedure },
    },
    {
      title: "How to verify the design",
      description: "In a fresh test schema, run the script, then try reserving four more units in a second session before the first commits. Expect the second update to wait and then reject the request after commit. Inspect the SKU lookup with DBMS_XPLAN. The primary key supports the lookup, but the optimizer may scan a tiny table.",
      example: { language: "Oracle SQL", code: `EXPLAIN PLAN FOR
SELECT available FROM inventory WHERE sku = 'KB-01';
SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);` },
    },
  ],
} satisfies Project;
