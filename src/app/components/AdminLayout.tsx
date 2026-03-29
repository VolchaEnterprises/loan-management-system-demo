import { Outlet, Link, useLocation } from "react-router";
import { 
  Briefcase, 
  Search, 
  Bell, 
  User, 
  LayoutDashboard, 
  Users, 
  AlertCircle, 
  Smartphone 
} from "lucide-react";

export function AdminLayout() {
  const location = useLocation();

  const navItems = [
    { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { label: "Collections", path: "/admin/collections", icon: AlertCircle },
    { label: "Device Mgmt", path: "/admin/devices", icon: Smartphone },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Top Navigation */}
      <header className="bg-white border-b border-slate-200 h-16 flex-shrink-0 z-10">
        <div className="h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/admin" className="flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-orange-400" />
              <span className="text-lg font-bold tracking-tight text-slate-900">Jaza Loan Management</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-1 ml-4">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive 
                        ? "bg-slate-100 text-slate-900" 
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative hidden md:block w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search clients, devices, transactions..." 
                className="w-full pl-9 pr-4 py-1.5 bg-slate-100 border border-transparent rounded-full text-sm focus:bg-white focus:border-slate-300 focus:outline-none transition-all text-slate-900"
              />
            </div>
            <button className="text-slate-400 hover:text-slate-600 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-orange-400 rounded-full border-2 border-white translate-x-1/3 -translate-y-1/3"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200 cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                <User className="w-4 h-4" />
              </div>
              <div className="hidden lg:block">
                <p className="text-sm font-medium text-slate-900 leading-none">Sarah Jenkins</p>
                <p className="text-xs text-slate-500 mt-1">LMS Admin</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-x-hidden overflow-y-auto">
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
