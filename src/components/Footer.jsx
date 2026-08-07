import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer({ navigateTo }) {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          {/* Logo brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center cursor-pointer" onClick={() => navigateTo('Home')}>
              <div className="bg-blue-600 text-white p-2 rounded-lg flex items-center justify-center">
                <Heart className="h-4 w-4 fill-current" />
              </div>
              <span className="ml-2 text-xl font-bold text-white tracking-tight">Medora</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm">
              Deploying rule-based AI diagnostics, triage priority assignment, and patient flow management to build wait-free smart hospitals.
            </p>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Platform</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <button onClick={() => navigateTo('Home')} className="hover:text-blue-400 text-left transition-colors">Home</button>
              <button onClick={() => navigateTo('About')} className="hover:text-blue-400 text-left transition-colors">About Medora</button>
              <button onClick={() => navigateTo('BookAppointment')} className="hover:text-blue-400 text-left transition-colors">Book Slot</button>
              <button onClick={() => navigateTo('PatientDashboard')} className="hover:text-blue-400 text-left transition-colors">Dashboard</button>
            </div>
          </div>

          {/* Guidelines */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Medical Disclaimer</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              All triage advice, priority assignments, and diagnostic suggestions are rule-based recommendations. Always coordinate with licensed healthcare professionals.
            </p>
          </div>
        </div>

        {/* bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Medora Healthcare Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
