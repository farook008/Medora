import React from 'react';
import { BrainCircuit, Info, ShieldCheck, HelpCircle } from 'lucide-react';

export default function RecommendationCard({ analysis }) {
  if (!analysis) {
    return (
      <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl p-6 text-center text-slate-500 space-y-3">
        <HelpCircle className="h-10 w-10 text-slate-400 mx-auto animate-pulse" />
        <div>
          <h4 className="text-sm font-semibold text-slate-700">Awaiting Symptoms</h4>
          <p className="text-xs text-slate-400 mt-1">Please type at least 3 characters in the symptoms field to activate rule-based triaging.</p>
        </div>
      </div>
    );
  }

  const { department, specialist, advice, priority, priorityLabel } = analysis;

  return (
    <div className="bg-gradient-to-br from-blue-50/70 to-indigo-50/50 border border-blue-100 rounded-2xl p-6 shadow-md shadow-blue-100/50 space-y-4 animate-fade-in">
      <div className="flex items-center justify-between border-b border-blue-100 pb-3">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-blue-600 animate-pulse" />
          <span className="text-sm font-extrabold text-blue-900 tracking-tight">Medora Triager AI</span>
        </div>
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
          priority === 'High' ? 'bg-red-500 text-white animate-bounce' :
          priority === 'Medium' ? 'bg-amber-100 text-amber-800' :
          'bg-emerald-100 text-emerald-800'
        }`}>
          {priorityLabel}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Recommended Dept.</span>
          <span className="text-sm font-bold text-slate-800 block mt-0.5">{department}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Recommended Specialist</span>
          <span className="text-sm font-bold text-slate-800 block mt-0.5">{specialist}</span>
        </div>
      </div>

      <div className="bg-white/80 border border-blue-50/60 rounded-xl p-3.5 space-y-1.5 shadow-sm">
        <div className="flex items-center gap-1.5 text-slate-700 font-bold text-xs">
          <Info className="h-4 w-4 text-blue-500" />
          AI Healthcare Advice:
        </div>
        <p className="text-xs text-slate-600 leading-relaxed font-medium">
          {advice}
        </p>
      </div>

      <div className="flex items-start gap-2 text-[10px] text-slate-400 font-medium">
        <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
        <span>For medical emergencies, please head directly to the nearest urgent care facility or call local emergency dispatch.</span>
      </div>
    </div>
  );
}
