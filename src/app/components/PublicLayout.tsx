import { Outlet, Link } from "react-router";
import { Briefcase } from "lucide-react";

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Briefcase className="w-8 h-8 text-orange-400" />
            <span className="text-xl font-bold tracking-tight text-slate-900">Jaza Loan Management</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link to="/admin" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">Admin Portal</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-7xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
}
