import Link from "next/link";

const navItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Runs", href: "/runs" },
  { label: "Leads", href: "/leads" },
  { label: "Settings", href: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-64 border-r border-gray-200 bg-white p-5 md:block">
      <div className="mb-8">
        <h2 className="text-lg font-bold">Lead Extractor</h2>
        <p className="text-xs text-gray-500">Instagram research assistant</p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}