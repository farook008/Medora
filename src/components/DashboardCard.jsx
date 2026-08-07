import React from 'react';

export default function DashboardCard({ title, value, icon: Icon, colorClass = 'blue', subtitle }) {
  const colorMap = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    red: 'bg-red-50 text-red-600 border-red-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  };

  const selectedColor = colorMap[colorClass] || colorMap.blue;

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center justify-between">
      <div className="space-y-1">
        <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">{title}</span>
        <div className="text-3xl font-black text-slate-800 tracking-tight">{value}</div>
        {subtitle && <p className="text-[11px] text-slate-400 font-medium">{subtitle}</p>}
      </div>

      <div className={`p-3.5 rounded-xl border ${selectedColor} shrink-0`}>
        {Icon && <Icon className="h-6 w-6" />}
      </div>
    </div>
  );
}
