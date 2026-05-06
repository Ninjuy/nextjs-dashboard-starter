import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-50 to-white">
      <div className="text-center space-y-6 px-4">
        <h1 className="text-4xl font-bold text-gray-900">
          Next.js Dashboard Starter
        </h1>
        <p className="text-lg text-gray-500 max-w-md mx-auto">
          A clean, production-ready dashboard template built with Next.js 14,
          TypeScript, and Tailwind CSS.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/dashboard"
            className="px-6 py-3 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 transition-colors"
          >
            View Dashboard →
          </Link>
          <a
            href="https://github.com/YOUR_USERNAME/nextjs-dashboard-starter"
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            GitHub
          </a>
        </div>
        <div className="flex flex-wrap gap-2 justify-center text-sm text-gray-400">
          {["Next.js 14", "TypeScript", "Tailwind CSS", "Recharts", "App Router"].map((tag) => (
            <span key={tag} className="px-3 py-1 bg-gray-100 rounded-full">{tag}</span>
          ))}
        </div>
      </div>
    </main>
  );
}
