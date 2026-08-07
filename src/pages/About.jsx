import React from 'react';
import { ShieldAlert, Heart, Users, Sparkles, Stethoscope, ChevronRight } from 'lucide-react';

export default function About({ navigateTo }) {
  return (
    <div className="bg-slate-50/50 min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* Intro */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-600 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Heart className="h-4 w-4 text-blue-500" />
            Healthcare Innovation
          </div>
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight leading-none">
            About <span className="text-blue-600">Medora</span> System
          </h1>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Medora is an AI-inspired hospital patient queue and triage simulator designed to reduce patient wait times, intelligently direct patients to specialty clinics, and organize hospital flow efficiently.
          </p>
        </div>

        {/* Feature grid detail */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Why Medora is Different</h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              In standard clinics, patient queues are organized strictly on a "first-come, first-served" basis. This model fails during high capacity times where severe emergency situations (such as sudden chest pains) are mixed in with routine checks (like simple follow-ups).
            </p>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Medora resolves this using natural language rule parsing. By analyzing the keyword inputs in symptoms, patients are allocated a priority index, sorting queues live to save lives.
            </p>

            <button
              onClick={() => navigateTo('BookAppointment')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition-all group"
            >
              Test Appointment Booking
              <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-50 rounded-full blur-xl opacity-80"></div>

            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 pb-3 border-b border-slate-100">
              <Sparkles className="h-5 w-5 text-blue-500" />
              Core Rule Engine Guidelines
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex gap-3">
                <div className="p-2 bg-slate-50 text-slate-600 rounded-lg border border-slate-100 shrink-0">
                  <Stethoscope className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Automatic Department Matching</h4>
                  <p className="text-slate-500 mt-0.5">Keywords like "tooth" route to Dentistry, while "heart" or "chest pain" routes to Cardiology.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="p-2 bg-red-50 text-red-600 rounded-lg border border-red-100 shrink-0">
                  <ShieldAlert className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Queue Triage Priority Badges</h4>
                  <p className="text-slate-500 mt-0.5">High, Medium, and Low urgencies are color-flagged on the Administrator's master queue table.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-100 shrink-0">
                  <Users className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Dynamic Live Search</h4>
                  <p className="text-slate-500 mt-0.5">Search appointments in real-time by name or reported symptoms.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
