import React from 'react';
import AppointmentForm from '../components/AppointmentForm';
import { ShieldCheck, HeartPulse, Sparkles } from 'lucide-react';

export default function BookAppointment({ currentUser, onBookingCreated }) {
  return (
    <div className="bg-slate-50/50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Page title area */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-blue-600 font-extrabold text-xs uppercase tracking-wider">
              <Sparkles className="h-4 w-4" /> Smart Triage & Scheduling
            </div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">
              Request Your Hospital Slot
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm max-w-2xl">
              Describe symptoms in plain English. Medora matches you instantly to correct clinics, outputs direct health advices, and calculates urgency level queue badges.
            </p>
          </div>

          <div className="bg-blue-50 text-blue-700 border border-blue-100 px-4 py-3 rounded-2xl flex items-center gap-3 shrink-0">
            <HeartPulse className="h-6 w-6 text-blue-500 shrink-0" />
            <div className="text-xs font-semibold">
              <span className="block text-slate-800 font-bold leading-none">Instant Queue Code</span>
              Auto-generated tickets immediately on save.
            </div>
          </div>
        </div>

        {/* Appointment form container */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 sm:p-8">
          <AppointmentForm
            defaultPatientName={currentUser ? currentUser.name : ''}
            onSubmitSuccess={onBookingCreated}
          />
        </div>

        {/* Dynamic Disclaimer banner */}
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-3.5 items-start max-w-4xl mx-auto text-amber-900 text-xs leading-relaxed font-medium">
          <ShieldCheck className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <strong>Disclaimer:</strong> The AI diagnosis engine uses rule-based text mapping to find matches (e.g., tooth pain to Dentistry, chest pain to Cardiology). It is designed to demonstrate smart triaging for hackathons and demonstration use cases, and is not a substitute for certified medical triage assessment.
          </div>
        </div>
      </div>
    </div>
  );
}
