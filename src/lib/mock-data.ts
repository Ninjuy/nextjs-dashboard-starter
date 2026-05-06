export const revenueData = [
  { month: "Jan", revenue: 42000, expenses: 28000 },
  { month: "Feb", revenue: 38000, expenses: 25000 },
  { month: "Mar", revenue: 55000, expenses: 31000 },
  { month: "Apr", revenue: 61000, expenses: 34000 },
  { month: "May", revenue: 49000, expenses: 29000 },
  { month: "Jun", revenue: 72000, expenses: 38000 },
  { month: "Jul", revenue: 68000, expenses: 36000 },
  { month: "Aug", revenue: 83000, expenses: 42000 },
];

export const stats = [
  { label: "Total Revenue",  value: "$468,000", change: "+12.5%", up: true },
  { label: "Active Users",   value: "24,321",   change: "+8.2%",  up: true },
  { label: "New Orders",     value: "1,429",    change: "+3.1%",  up: true },
  { label: "Churn Rate",     value: "2.4%",     change: "-0.8%",  up: false },
];

export const recentOrders = [
  { id: "#ORD-001", customer: "Alice Johnson",  amount: 1200, status: "Paid",    date: "2026-05-01" },
  { id: "#ORD-002", customer: "Bob Smith",      amount: 890,  status: "Pending", date: "2026-05-02" },
  { id: "#ORD-003", customer: "Carol White",    amount: 3400, status: "Paid",    date: "2026-05-03" },
  { id: "#ORD-004", customer: "David Lee",      amount: 560,  status: "Failed",  date: "2026-05-03" },
  { id: "#ORD-005", customer: "Emma Davis",     amount: 2100, status: "Paid",    date: "2026-05-04" },
];

export const navItems = [
  { label: "Dashboard",  href: "/dashboard",          icon: "📊" },
  { label: "Orders",     href: "/dashboard/orders",   icon: "📦" },
  { label: "Customers",  href: "/dashboard/customers",icon: "👥" },
  { label: "Products",   href: "/dashboard/products", icon: "🛍️" },
  { label: "Reports",    href: "/dashboard/reports",  icon: "📈" },
  { label: "Settings",   href: "/dashboard/settings", icon: "⚙️" },
];
