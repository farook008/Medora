import React, { useState } from 'react';
import AppointmentCard from '../components/AppointmentCard';
import DashboardCard from '../components/DashboardCard';
import { User, Mail, Phone, Calendar, Smile, Sparkles, AlertOctagon } from 'lucide-react';

export default function PatientDashboard({ currentUser, appointments, onCancel, onUpdateDate, navigateTo }) {
  const [activeTab, setActiveTab] = useState('upcoming'); // upcoming, history

  if (!currentUser) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full p-8 text-center space-y-4">
          <AlertOctagon className="h-12 w-12 text-red-500 mx-auto" />
          <h2 className="text-xl font-bold text-slate-800">Access Denied</h2>
          <p className="text-slate-500 text-sm">Please sign in to view your patient care records and dashboard.</p>
          <button
            onClick={() => navigateTo('Login')}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md text-xs transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // Filter appointments belonging to this user
  // (matches either exact email or name since user might book slots with custom subnames)
  const patientAppointments = appointments.filter(
    (app) => app.patientName.toLowerCase() === currentUser.name.toLowerCase() || app.phone === currentUser.phone
  );

  const upcomingAppointments = patientAppointments.filter(
    (app) => app.status === 'Pending' || app.status === 'Confirmed'
  );

  const pastAppointments = patientAppointments.filter(
    (app) => app.status === 'Completed' || app.status === 'Cancelled'
  );

  // Statistics
  const totalBooked = patientAppointments.length;
  const highPriority = patientAppointments.filter((app) => app.priority === 'High').length;
  const completedCount = patientAppointments.filter((app) => app.status === 'Completed').length;

  return (
    <div className="bg-slate-50/50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Header Title */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              Secure Patient Area
            </span>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight mt-1 flex items-center gap-2">
              Hello, {currentUser.name} <Smile className="h-6 w-6 text-yellow-500 shrink-0" />
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm">
              Review triage priority statuses, track department diagnostics, and reschedule slots.
            </p>
          </div>

          <button
            onClick={() => navigateTo('BookAppointment')}
            className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-100 hover:shadow-lg transition-all flex items-center gap-1.5"
          >
            <Sparkles className="h-4 w-4" /> Book New Appointment
          </button>
        </div>

        {/* Stats and Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Profile Sidebar */}
          <div className="lg:col-span-4 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">My Patient Profile</h3>
              <p className="text-slate-400 text-[10px]">Your personal registration info saved in local storage.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-slate-50 text-slate-500 rounded-xl border border-slate-100 shrink-0">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block leading-none">NAME</span>
                  <span className="text-xs font-bold text-slate-700">{currentUser.name}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-slate-50 text-slate-500 rounded-xl border border-slate-100 shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block leading-none">EMAIL</span>
                  <span className="text-xs font-bold text-slate-700 truncate block max-w-[200px]">{currentUser.email}</span>
                </div>
              </div>

              {currentUser.phone && (
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-slate-50 text-slate-500 rounded-xl border border-slate-100 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block leading-none">PHONE</span>
                    <span className="text-xs font-bold text-slate-700">{currentUser.phone}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Admin trigger warning */}
            {currentUser.isAdmin && (
              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 space-y-2 text-xs text-indigo-900 font-medium">
                <div className="font-bold flex items-center gap-1.5 text-indigo-950">
                  <AlertOctagon className="h-4 w-4 text-indigo-500" />
                  Admin Privilege Activated
                </div>
                <p className="text-[11px] leading-relaxed">
                  You possess clinic manager roles. Visit the <strong>Admin Dashboard</strong> to manage and modify any patient queues!
                </p>
                <button
                  onClick={() => navigateTo('AdminDashboard')}
                  className="w-full mt-1.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-[10px] shadow-sm transition-colors"
                >
                  Go To Admin Dashboard
                </button>
              </div>
            )}
          </div>

          {/* Core Dashboard Tabs & Feed */}
          <div className="lg:col-span-8 space-y-6">

            {/* Quick mini indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <DashboardCard
                title="Total Bookings"
                value={totalBooked}
                icon={Calendar}
                colorClass="blue"
                subtitle="Appointments created"
              />
              <DashboardCard
                title="High Priority"
                value={highPriority}
                icon={AlertOctagon}
                colorClass="red"
                subtitle="Auto-flagged severe cases"
              />
              <DashboardCard
                title="Completed Slots"
                value={completedCount}
                icon={Smile}
                colorClass="emerald"
                subtitle="Visits carried out"
              />
            </div>

            {/* List and Tabs panel */}
            <div className="bg-white border border-slate-100 rounded-3xl p-5 sm:p-6 shadow-sm space-y-6">

              {/* Tab Selector */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab('upcoming')}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                      activeTab === 'upcoming'
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-100'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    Upcoming & Pending ({upcomingAppointments.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('history')}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                      activeTab === 'history'
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-100'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    History ({pastAppointments.length})
                  </button>
                </div>
              </div>

              {/* Appointment Lists */}
              <div className="space-y-4">
                {activeTab === 'upcoming' ? (
                  upcomingAppointments.length > 0 ? (
                    upcomingAppointments.map((app) => (
                      <AppointmentCard
                        key={app.id}
                        appointment={app}
                        onCancel={onCancel}
                        onUpdateDate={onUpdateDate}
                        showPatientInfo={true}
                      />
                    ))
                  ) : (
                    <div className="text-center py-12 text-slate-500 space-y-2">
                      <p className="text-sm font-semibold text-slate-600">No upcoming appointments scheduled.</p>
                      <p className="text-xs text-slate-400">Feel free to book a priority-smart appointment slot any time.</p>
                    </div>
                  )
                ) : (
                  pastAppointments.length > 0 ? (
                    pastAppointments.map((app) => (
                      <AppointmentCard
                        key={app.id}
                        appointment={app}
                        onCancel={onCancel}
                        onUpdateDate={onUpdateDate}
                        showPatientInfo={true}
                      />
                    ))
                  ) : (
                    <div className="text-center py-12 text-slate-500">
                      <p className="text-sm font-semibold text-slate-600">No past/history records found.</p>
                    </div>
                  )
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
