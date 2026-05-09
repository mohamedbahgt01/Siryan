import React from "react";
import { StatusBadge } from "./StatusBadge";
import { incomingOrders } from "../data/pharmacy-data";

export function IncomingOrdersTable() {
  return (
    <div className="mt-8 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card-bg)] shadow-[0_18px_50px_rgba(23,40,58,0.07)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-8 py-6">
        <h3 className="text-[24px] font-black tracking-tight text-[var(--text-primary)]">Incoming Orders</h3>
        <div className="flex gap-6 mt-1">
          <button className="border-b-[3px] border-[var(--accent)] px-1 pb-1 text-[15px] font-black text-[var(--text-primary)]">Pending</button>
          <button className="px-1 pb-1 text-[15px] font-bold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">Completed</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--surface-raised)] text-[12px] font-black uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              <th className="px-8 py-5">Order ID</th>
              <th className="px-8 py-5">Supplier</th>
              <th className="px-8 py-5">Expected Delivery</th>
              <th className="px-8 py-5">Items Count</th>
              <th className="px-8 py-5">Status</th>
              <th className="px-8 py-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="text-[15px]">
            {incomingOrders.map((order) => (
              <tr key={order.id} className="border-b border-[var(--border)]/70 transition-colors last:border-0 hover:bg-[var(--surface-raised)]/55">
                <td className="px-8 py-5 font-black text-[var(--text-primary)]">{order.id}</td>
                <td className="px-8 py-5 font-medium text-[var(--text-secondary)]">{order.supplier}</td>
                <td className="px-8 py-5 font-medium text-[var(--text-secondary)]">{order.expectedDelivery}</td>
                <td className="px-8 py-5 font-medium text-[var(--text-secondary)]">{order.itemsCount}</td>
                <td className="px-8 py-5"><StatusBadge status={order.status} /></td>
                <td className="px-8 py-5 text-right">
                  {/* Empty space for action based on screenshot */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
