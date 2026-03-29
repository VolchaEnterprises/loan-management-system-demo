import { ArrowUpRight, ArrowDownRight, Users, Smartphone, AlertTriangle, DollarSign } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Jan", actual: 5200000, target: 5800000 },
  { name: "Feb", actual: 6700000, target: 5800000 },
  { name: "Mar", actual: 7900000, target: 6500000 },
  { name: "Apr", actual: 6200000, target: 6500000 },
  { name: "May", actual: 7500000, target: 7100000 },
  { name: "Jun", actual: 8400000, target: 7800000 },
];

const transactions = [
  { id: "TX-9021", client: "Acme Corp", amount: 162500.00, status: "paid", date: "Today, 10:42 AM" },
  { id: "TX-9020", client: "Globex Inc", amount: 109265.00, status: "paid", date: "Today, 09:15 AM" },
  { id: "TX-9019", client: "Soylent Corp", amount: 416000.00, status: "overdue", date: "Yesterday" },
  { id: "TX-9018", client: "Initech", amount: 58500.00, status: "paid", date: "Yesterday" },
  { id: "TX-9017", client: "Massive Dynamic", amount: 143000.00, status: "overdue", date: "2 days ago" },
  { id: "TX-9016", client: "Umbrella Corp", amount: 123500.00, status: "paid", date: "2 days ago" },
];

export function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Executive Overview</h1>
          <p className="text-slate-500 mt-1 text-sm">Real-time performance metrics and portfolio health.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-white border border-slate-200 text-sm font-medium text-slate-700 py-2 px-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400">
            <option>Last 30 Days</option>
            <option>This Quarter</option>
            <option>Year to Date</option>
          </select>
          <button className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-2 px-4 rounded-lg shadow-sm transition-colors">
            Generate Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Total Outstanding Balance" 
          value="KES 312M" 
          trend="+12%" 
          isPositive={true} 
          icon={<DollarSign className="w-5 h-5 text-slate-600" />} 
        />
        <KPICard 
          title="Portfolio at Risk (PAR)" 
          value="4.2%" 
          trend="-0.8%" 
          isPositive={true} 
          icon={<AlertTriangle className="w-5 h-5 text-slate-600" />} 
        />
        <KPICard 
          title="Active Clients" 
          value="842" 
          trend="+45" 
          isPositive={true} 
          icon={<Users className="w-5 h-5 text-slate-600" />} 
        />
        <KPICard 
          title="Devices Locked" 
          value="18" 
          trend="+3" 
          isPositive={false} 
          icon={<Smartphone className="w-5 h-5 text-slate-600" />} 
        />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        
        {/* Left: Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-900">Monthly Collections</h2>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-orange-400"></span>
                <span className="text-slate-600 font-medium">Actual</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-slate-200"></span>
                <span className="text-slate-600 font-medium">Target</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(val) => `KES ${val/1000000}M`} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="actual" fill="#fb923c" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="target" fill="#e2e8f0" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Transactions */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900">Recent Transactions</h2>
            <button className="text-sm font-medium text-orange-500 hover:text-orange-600 transition-colors">View All</button>
          </div>
          <div className="flex-1 overflow-auto p-2">
            <ul className="divide-y divide-slate-100">
              {transactions.map((tx) => (
                <li key={tx.id} className="p-4 hover:bg-slate-50 transition-colors rounded-lg flex justify-between items-center group cursor-pointer">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 group-hover:text-orange-500 transition-colors">{tx.client}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{tx.id} • {tx.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">KES {tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    <div className="mt-1">
                      {tx.status === 'paid' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-200">
                          Paid
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-red-50 text-red-600 border border-red-200">
                          Overdue
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}

function KPICard({ title, value, trend, isPositive, icon }: { title: string, value: string, trend: string, isPositive: boolean, icon: React.ReactNode }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between group hover:border-slate-300 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-slate-50 rounded-lg border border-slate-100 group-hover:bg-orange-50 group-hover:border-orange-100 group-hover:text-orange-500 transition-colors">
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
          {isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
          {trend}
        </div>
      </div>
      <div>
        <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
        <p className="text-3xl font-extrabold text-slate-900 tracking-tight">{value}</p>
      </div>
    </div>
  );
}
