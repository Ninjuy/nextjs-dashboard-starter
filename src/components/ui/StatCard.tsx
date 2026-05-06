import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  up: boolean;
}

export function StatCard({ label, value, change, up }: StatCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      <p className={cn("text-sm font-medium mt-2", up ? "text-green-600" : "text-red-500")}>
        {up ? "↑" : "↓"} {change} vs last month
      </p>
    </div>
  );
}
