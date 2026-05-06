import { formatCurrency, formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface Order {
  id: string;
  customer: string;
  amount: number;
  status: string;
  date: string;
}

const statusStyle: Record<string, string> = {
  Paid:    "bg-green-50 text-green-700",
  Pending: "bg-yellow-50 text-yellow-700",
  Failed:  "bg-red-50 text-red-600",
};

export function OrdersTable({ orders }: { orders: Order[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100">
            {["Order", "Customer", "Amount", "Status", "Date"].map((h) => (
              <th key={h} className="text-left py-3 px-4 text-gray-500 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-gray-50 transition-colors">
              <td className="py-3 px-4 font-mono text-gray-600">{order.id}</td>
              <td className="py-3 px-4 font-medium text-gray-800">{order.customer}</td>
              <td className="py-3 px-4 text-gray-700">{formatCurrency(order.amount)}</td>
              <td className="py-3 px-4">
                <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium", statusStyle[order.status])}>
                  {order.status}
                </span>
              </td>
              <td className="py-3 px-4 text-gray-500">{formatDate(order.date)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
