import { useState } from "react";
import { Phone, Clock, FileText, CheckCircle, MessageSquare, Plus, Send } from "lucide-react";

const arrearsClients = [
  { id: 1, name: "Marcus Johnson", dpd: 14, amount: 24050.00, phone: "+254 712 345678", risk: "Medium" },
  { id: 2, name: "Sarah Williams", dpd: 45, amount: 58565.00, phone: "+254 723 456789", risk: "High" },
  { id: 3, name: "David Chen", dpd: 8, amount: 12350.00, phone: "+254 734 567890", risk: "Low" },
  { id: 4, name: "Jessica Taylor", dpd: 22, amount: 27300.00, phone: "+254 745 678901", risk: "Medium" },
  { id: 5, name: "Michael Brown", dpd: 60, amount: 115700.00, phone: "+254 756 789012", risk: "High" },
  { id: 6, name: "Emma Davis", dpd: 3, amount: 5850.00, phone: "+254 767 890123", risk: "Low" },
  { id: 7, name: "James Wilson", dpd: 30, amount: 45500.00, phone: "+254 778 901234", risk: "High" },
];

const callLogs = [
  { id: 101, type: "Promised to Pay", agent: "Sarah J.", time: "Today, 10:45 AM", note: "Client picked up. Apologized for delay, promised to make full payment by Friday." },
  { id: 102, type: "Unreachable", agent: "Mike T.", time: "Yesterday, 02:15 PM", note: "Left voicemail. Sent automated SMS reminder." },
  { id: 103, type: "Log Call", agent: "Sarah J.", time: "3 days ago", note: "Spoke with client's spouse. They are currently traveling, will follow up Monday." },
];

export function Collections() {
  const [activeClient, setActiveClient] = useState(arrearsClients[0]);

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Collections Workspace</h1>
        <p className="text-slate-500 mt-1 text-sm">Manage accounts in arrears and track agent interactions.</p>
      </div>

      <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex overflow-hidden">
        
        {/* Left Pane: Clients in Arrears */}
        <div className="w-1/3 border-r border-slate-200 flex flex-col bg-slate-50/50">
          <div className="p-4 border-b border-slate-200 bg-white flex justify-between items-center">
            <h2 className="font-bold text-slate-900">Accounts in Arrears</h2>
            <span className="bg-rose-100 text-rose-700 text-xs font-bold px-2 py-1 rounded-full">{arrearsClients.length} Open</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {arrearsClients.map(client => (
              <button
                key={client.id}
                onClick={() => setActiveClient(client)}
                className={`w-full text-left p-4 rounded-lg transition-all border ${
                  activeClient.id === client.id 
                    ? "bg-white border-orange-200 shadow-sm ring-1 ring-orange-500 relative" 
                    : "border-transparent hover:bg-slate-100"
                }`}
              >
                {activeClient.id === client.id && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500 rounded-l-lg"></div>
                )}
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-900 truncate">{client.name}</h3>
                  <span className="font-mono text-sm font-bold text-slate-900">KES {client.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className={`font-semibold px-2 py-0.5 rounded ${
                    client.dpd > 30 ? "bg-rose-100 text-rose-700" : 
                    client.dpd > 10 ? "bg-amber-100 text-amber-700" : "bg-slate-200 text-slate-700"
                  }`}>
                    {client.dpd} DPD
                  </span>
                  <span className="text-slate-500">{client.phone}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Pane: Active Client Workspace */}
        <div className="flex-1 flex flex-col bg-white">
          
          {/* Client Header */}
          <div className="p-6 border-b border-slate-200 flex justify-between items-start bg-slate-50/30">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h2 className="text-2xl font-bold text-slate-900">{activeClient.name}</h2>
                <span className="bg-rose-50 text-rose-600 border border-rose-200 text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md">
                  Overdue
                </span>
              </div>
              <div className="flex items-center gap-6 text-sm text-slate-600">
                <span className="flex items-center gap-1.5"><Phone className="w-4 h-4" /> {activeClient.phone}</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {activeClient.dpd} Days Past Due</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Overdue</p>
              <p className="text-3xl font-extrabold text-slate-900">KES {activeClient.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            </div>
          </div>

          {/* Call Log Feed */}
          <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
            <h3 className="text-sm font-bold text-slate-900 mb-6 flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-500" />
              Interaction History
            </h3>
            
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
              {callLogs.map((log) => (
                <div key={log.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 group-[.is-active]:bg-orange-50 text-slate-500 group-[.is-active]:text-orange-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    {log.type === 'Promised to Pay' && <CheckCircle className="w-5 h-5" />}
                    {log.type === 'Unreachable' && <Phone className="w-5 h-5" />}
                    {log.type === 'Log Call' && <MessageSquare className="w-5 h-5" />}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-slate-900 text-sm">{log.type}</span>
                      <time className="text-xs font-medium text-slate-500">{log.time}</time>
                    </div>
                    <p className="text-sm text-slate-600 mb-3 leading-relaxed">{log.note}</p>
                    <div className="text-xs font-medium text-slate-400">Agent: {log.agent}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Input Area */}
          <div className="p-6 border-t border-slate-200 bg-white">
            <div className="flex gap-3 mb-4">
              <button className="flex-1 bg-white border border-slate-300 hover:border-emerald-500 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 font-semibold py-2 px-4 rounded-lg text-sm transition-all flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4" /> Promised to Pay
              </button>
              <button className="flex-1 bg-white border border-slate-300 hover:border-rose-500 hover:bg-rose-50 text-slate-700 hover:text-rose-700 font-semibold py-2 px-4 rounded-lg text-sm transition-all flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" /> Unreachable
              </button>
              <button className="flex-1 bg-white border border-slate-300 hover:border-slate-500 hover:bg-slate-50 text-slate-700 font-semibold py-2 px-4 rounded-lg text-sm transition-all flex items-center justify-center gap-2">
                <MessageSquare className="w-4 h-4" /> Log Call
              </button>
            </div>
            
            <div className="relative">
              <textarea 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 pr-12 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all resize-none min-h-[80px]"
                placeholder="Add a new comment or interaction note..."
              ></textarea>
              <button className="absolute bottom-3 right-3 p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md shadow-sm transition-colors">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
