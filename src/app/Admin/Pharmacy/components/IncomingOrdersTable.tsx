import React from "react";
import { StatusBadge } from "./StatusBadge";
import { incomingOrders } from "../data/pharmacy-data";

export function IncomingOrdersTable() {
  return (
    <div className="bg-white rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] border border-gray-100/50 overflow-hidden mt-8">
      <div className="px-8 py-6 border-b border-gray-100/60 flex justify-between items-center">
        <h3 className="text-[24px] font-bold text-gray-900 tracking-tight">Incoming Orders</h3>
        <div className="flex gap-6 mt-1">
          <button className="text-[15px] font-bold text-gray-900 border-b-[3px] border-gray-900 pb-1 px-1">Pending</button>
          <button className="text-[15px] font-semibold text-gray-500 pb-1 px-1 hover:text-gray-700 transition-colors">Completed</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-gray-100/60 text-[14px] font-semibold text-gray-500">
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
              <tr key={order.id} className="border-b border-gray-50/50 last:border-0 hover:bg-gray-50/30 transition-colors">
                <td className="px-8 py-5 font-semibold text-gray-900">{order.id}</td>
                <td className="px-8 py-5 text-gray-600 font-medium">{order.supplier}</td>
                <td className="px-8 py-5 text-gray-600 font-medium">{order.expectedDelivery}</td>
                <td className="px-8 py-5 text-gray-600 font-medium">{order.itemsCount}</td>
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
