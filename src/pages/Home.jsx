import React from 'react';
import Hero from '../components/Hero';
import { Stethoscope, Calendar, ShieldAlert } from 'lucide-react';

export default function Home({ currentUser, navigateTo }) {
  const handleCTA = () => {
    if (currentUser) {
      navigateTo('BookAppointment');
    } else {
      navigateTo('Login');
    }
  };

  const features = [
    {
      title: "AI Symptom Analyzer",
      description: "Instantly analyze symptoms like cough, skin rashes, or chest pains using our rule-based triage system.",
      icon: Stethoscope,
      color: "text-blue-500 bg-blue-50"
    },
    {
      title: "Smart Wait Prioritization",
      description: "Patient queues are organized by priority (Critical, Attention Needed, or Routine) to optimize care delivery.",
      icon: ShieldAlert,
      color: "text-red-500 bg-red-50"
    },
    {
      title: "Seamless Booking Flow",
      description: "Schedule your preferred times, instantly obtain unique token numbers, and monitor appointment status.",
      icon: Calendar,
      color: "text-emerald-500 bg-emerald-50"
    }
  ];

  return (
    <div className="bg-slate-50/50 min-h-screen">
      {/* Hero section wrapper */}
      <Hero onBookClick={handleCTA} onExploreClick={() => navigateTo('About')} />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        {/* Core Features list */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
              Platform Features Overview
            </h2>
            <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
              Medora integrates smart logic with automated task scheduling to eliminate long waiting lines, simplify booking, and prioritize patients who need immediate attention.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feat, i) => (
              <div
                key={i}
                className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all space-y-4 hover:-translate-y-1 duration-200"
              >
                <div className={`p-3.5 rounded-xl border border-transparent inline-flex ${feat.color}`}>
                  <feat.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">{feat.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Demo instructions */}
        <section className="bg-gradient-to-br from-indigo-900 to-blue-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-[10px] bg-white/10 border border-white/20 px-3 py-1 rounded-full font-bold uppercase tracking-widest text-blue-300">
                HACKATHON QUICK DEMO GUIDE
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                How to evaluate this project in 2 minutes:
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                We've simulated a full clinic flow. Register as a patient, book slot, then check the Admin Panel to review auto-calculated department-wise metrics and triage priorities!
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => navigateTo('Register')}
                  className="px-5 py-2.5 bg-white text-blue-900 rounded-xl font-bold text-xs shadow-md hover:bg-slate-100 transition-colors"
                >
                  1. Register New Account
                </button>
                <button
                  onClick={() => {
                    if (currentUser) navigateTo('BookAppointment');
                    else navigateTo('Login');
                  }}
                  className="px-5 py-2.5 bg-blue-600/80 hover:bg-blue-600 text-white rounded-xl font-bold text-xs border border-blue-500/30 transition-colors"
                >
                  2. Book Slots
                </button>
              </div>
            </div>

            {/* Step badges */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex gap-3.5 items-start">
                <div className="h-6 w-6 rounded-full bg-blue-50 text-white flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100">AI Department Triaging</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Typing "chest pain" or "severe pain" immediately sets correct doctor and priorities.</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex gap-3.5 items-start">
                <div className="h-6 w-6 rounded-full bg-blue-50 text-white flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100">Interactive Patients Dash</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Patient can check triage advice, reschedule date, or cancel upcoming ticket slots.</p>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex gap-3.5 items-start">
                <div className="h-6 w-6 rounded-full bg-blue-50 text-white flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100">Live Hospital Admin Dashboard</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Search patient names, track high triage alerts, and modify status (Pending/Confirmed/Completed/Cancelled).</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
