import React from 'react';
import { ShieldAlert, ArrowRight, Activity, CalendarCheck } from 'lucide-react';

export default function Hero({ onBookClick, onExploreClick }) {
  return (
    <div className="relative overflow-hidden bg-slate-900 text-white py-16 sm:py-24">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/40 via-slate-900 to-slate-900 z-0"></div>

      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-xs font-semibold uppercase tracking-wider shadow-inner">
              <Activity className="h-4 w-4 animate-pulse text-blue-400" />
              Smart Wait-time Prioritization
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none">
              Smart healthcare starts with{" "}
              <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Medora
              </span>
            </h1>

            <p className="text-slate-300 text-lg max-w-2xl mx-auto lg:mx-0">
              An AI-powered patient management system. Describe symptoms in plain language, receive instant department recommendation, get custom safety advice, and book priority-smart appointments immediately.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onBookClick}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2 group"
              >
                Book Appointment Now
                <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-8 py-4 bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold rounded-xl hover:text-white transition-all flex items-center justify-center gap-2"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right graphics - Smart stats box */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 opacity-20 blur-xl"></div>

            <div className="relative bg-slate-800/95 border border-slate-700/60 rounded-2xl p-6 sm:p-8 shadow-2xl">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 pb-3 border-b border-slate-700">
                <ShieldAlert className="h-5 w-5 text-blue-400" />
                How Smart Triaging Works
              </h3>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-blue-500/10 rounded-xl flex items-center justify-center border border-blue-500/20">
                    <Activity className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-100">AI Symptom Analysis</h4>
                    <p className="text-xs text-slate-400 mt-1">Rule-based diagnosis maps inputs to matching specialized hospital departments.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-orange-500/10 rounded-xl flex items-center justify-center border border-orange-500/20">
                    <ShieldAlert className="h-5 w-5 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-100">Smart Priority Classification</h4>
                    <p className="text-xs text-slate-400 mt-1">Assigns critical, attention-needed, or routine triage rankings for patient safety.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
                    <CalendarCheck className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-100">Token-Based Queue Management</h4>
                    <p className="text-xs text-slate-400 mt-1">Generates unique ticket numbers instantly with real-time status updates.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
