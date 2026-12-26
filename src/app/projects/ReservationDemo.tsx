"use client";

import { useState } from "react";

const orders = [{ id: "A", quantity: 3 }, { id: "B", quantity: 4 }];

export function ReservationDemo() {
  const [stock, setStock] = useState(5);
  const [result, setResult] = useState("Choose the first order.");
  return (
    <section className="glass-surface space-y-4 rounded-2xl p-5">
      <h2 className="text-2xl">Try a checkout race</h2>
      <p className="text-muted">A browser simulation with sample data. Reset and reverse the order to compare outcomes.</p>
      <p role="status" className="text-focus">{stock} of 5 units left. {result}</p>
      <div className="flex flex-wrap gap-3">
        {orders.map(({ id, quantity }) => (
          <button key={id} className="min-h-12 rounded-lg bg-accent-active px-4" onClick={() => {
            if (stock < quantity) {
              setResult(`Order ${id} rejected. Insufficient stock.`);
            } else {
              setStock(stock - quantity);
              setResult(`Order ${id} reserved ${quantity} units.`);
            }
          }}>Order {id} · {quantity} units</button>
        ))}
        <button className="min-h-12 px-2 underline" onClick={() => {
          setStock(5);
          setResult("Choose the first order.");
        }}>Reset</button>
      </div>
      <p className="text-sm text-muted">The SQL constraints and conditional update were tested in SQLite. The PL/SQL procedure and concurrent sessions still need verification on Oracle.</p>
      <a className="inline-block py-2 underline" href="/projects/inventory.sql" download>Download Oracle script</a>
    </section>
  );
}
