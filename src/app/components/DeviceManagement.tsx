import React, { useState } from "react";
import { 
  Smartphone, 
  MapPin, 
  Clock, 
  MoreVertical, 
  Radio, 
  Lock, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  Search,
  Filter
} from "lucide-react";

const devices = [
  { id: "DEV-01", client: "Eleanor Vance", model: "iPhone 15 Pro Max", imei: "358204119832104", status: "Active", lastSyncTime: "10 mins ago", lastSyncLoc: "San Francisco, CA", expanded: true },
  { id: "DEV-02", client: "Marcus Johnson", model: "Samsung Galaxy S24 Ultra", imei: "359182330129482", status: "Locked", lastSyncTime: "2 hours ago", lastSyncLoc: "Oakland, CA", expanded: false },
  { id: "DEV-03", client: "David Chen", model: "iPhone 14 Pro", imei: "352938102938475", status: "Active", lastSyncTime: "Just now", lastSyncLoc: "San Jose, CA", expanded: false },
  { id: "DEV-04", client: "Sarah Williams", model: "Google Pixel 8 Pro", imei: "351029384756281", status: "Pending", lastSyncTime: "1 day ago", lastSyncLoc: "Berkeley, CA", expanded: false },
  { id: "DEV-05", client: "Michael Brown", model: "iPhone 15", imei: "356827192837465", status: "Locked", lastSyncTime: "4 days ago", lastSyncLoc: "Sacramento, CA", expanded: false },
];

export function DeviceManagement() {
  const [data, setData] = useState(devices);

  const toggleRow = (id: string) => {
    setData(data.map(d => d.id === id ? { ...d, expanded: !d.expanded } : d));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Device Management (MDM)</h1>
          <p className="text-slate-500 mt-1 text-sm">Monitor, lock, and manage financed devices remotely.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search IMEI or Client..." 
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all bg-white w-64 text-slate-900 shadow-sm"
            />
          </div>
          <button className="flex items-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold py-2 px-4 rounded-lg shadow-sm transition-colors">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 shadow-sm rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200">
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Client Name</th>
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Device Model</th>
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">IMEI</th>
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">MDM Status</th>
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Last Synced</th>
              <th className="py-4 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((device) => (
              <React.Fragment key={device.id}>
                <tr className={`hover:bg-slate-50/50 transition-colors group ${device.expanded ? 'bg-slate-50/50' : ''}`}>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-xs shrink-0">
                        {device.client.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-semibold text-slate-900 whitespace-nowrap">{device.client}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-700 font-medium whitespace-nowrap flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-slate-400" />
                    {device.model}
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-500 font-mono tracking-tight">{device.imei}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                      device.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      device.status === 'Locked' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                      'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {device.status === 'Active' && <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5 animate-pulse"></span>}
                      {device.status === 'Locked' && <Lock className="w-3 h-3 mr-1" />}
                      {device.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-500">
                    <div className="flex flex-col">
                      <span className="flex items-center gap-1.5 text-slate-700 font-medium mb-0.5"><Clock className="w-3.5 h-3.5 text-slate-400" /> {device.lastSyncTime}</span>
                      <span className="flex items-center gap-1.5 text-xs"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {device.lastSyncLoc}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => toggleRow(device.id)}
                        className="p-2 text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors border border-transparent hover:border-orange-100"
                      >
                        {device.expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
                
                {/* Expanded Quick Actions Row */}
                {device.expanded && (
                  <tr>
                    <td colSpan={6} className="bg-slate-50 border-t border-slate-200 p-0">
                      <div className="p-6 flex items-center justify-between shadow-inner">
                        <div className="flex items-center gap-8">
                          <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Battery Status</p>
                            <p className="text-sm font-semibold text-emerald-600 flex items-center gap-2">84% (Charging)</p>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Network</p>
                            <p className="text-sm font-semibold text-slate-900 flex items-center gap-2">AT&T (5G)</p>
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">OS Version</p>
                            <p className="text-sm font-semibold text-slate-900 flex items-center gap-2">iOS 17.4.1</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <button className="flex items-center gap-2 bg-white border border-slate-300 hover:border-slate-400 text-slate-700 font-semibold py-2 px-4 rounded-lg shadow-sm transition-colors text-sm">
                            <Radio className="w-4 h-4 text-emerald-500" />
                            Send Ping
                          </button>
                          {device.status !== 'Locked' ? (
                            <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg shadow-sm transition-colors text-sm">
                              <Lock className="w-4 h-4" />
                              Lock Device
                            </button>
                          ) : (
                            <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-4 rounded-lg shadow-sm transition-colors text-sm">
                              <Lock className="w-4 h-4" />
                              Unlock Device
                            </button>
                          )}
                          <button className="flex items-center gap-2 bg-white border border-rose-200 hover:bg-rose-50 hover:border-rose-300 text-rose-600 font-semibold py-2 px-4 rounded-lg shadow-sm transition-colors text-sm ml-2">
                            <Trash2 className="w-4 h-4" />
                            Wipe Data
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
        
        {/* Pagination Footer */}
        <div className="px-6 py-4 border-t border-slate-200 bg-white flex items-center justify-between">
          <p className="text-sm text-slate-500 font-medium">Showing 1 to 5 of 24 devices</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-slate-200 rounded text-sm font-medium text-slate-400 bg-slate-50 cursor-not-allowed">Previous</button>
            <button className="px-3 py-1 border border-slate-200 rounded text-sm font-medium text-slate-700 bg-white hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
