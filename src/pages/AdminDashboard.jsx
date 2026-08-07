import React, { useState } from 'react';
import DashboardCard from '../components/DashboardCard';
import { Storage } from '../utils/localStorage';
import { Users, Calendar, AlertOctagon, RefreshCw, Eye, Sparkles, Trash2, Search, SlidersHorizontal, ShieldAlert, CheckCircle, AlertTriangle } from 'lucide-react';

export default function AdminDashboard({ currentUser, appointments, onUpdateStatus, onCancel, navigateTo }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All'); // All, Pending, Confirmed, Completed, Cancelled
  const [priorityFilter, setPriorityFilter] = useState('All'); // All, High, Medium, Low
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  if (!currentUser || !currentUser.isAdmin) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full p-8 text-center space-y-4">
          <ShieldAlert className="h-12 w-12 text-red-500 mx-auto" />
          <h2 className="text-xl font-bold text-slate-800">Admin Privileges Required</h2>
          <p className="text-slate-500 text-sm">
            This workspace contains sensitive clinic data and queues. Please log in with an administrator account to view.
          </p>
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs text-left text-slate-600">
            <strong>Hint:</strong> You can sign in using <strong>admin@medora.com</strong> with password <strong>admin123</strong> to experience the fully-unlocked demo panel.
          </div>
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

  // Statistics
  const registeredPatients = Storage.getUsers();
  const totalPatients = Math.max(registeredPatients.length, 1); // fallback to registered
  const totalAppointments = appointments.length;
  const highPriorityCases = appointments.filter((app) => app.priority === 'High' && app.status !== 'Cancelled').length;

  // Department-wise Stats calculation
  const deptStats = {};
  appointments.forEach((app) => {
    const dept = app.department || 'General Medicine';
    if (!deptStats[dept]) {
      deptStats[dept] = { count: 0, high: 0, active: 0 };
    }
    deptStats[dept].count += 1;
    if (app.priority === 'High') {
      deptStats[dept].high += 1;
    }
    if (app.status === 'Pending' || app.status === 'Confirmed') {
      deptStats[dept].active += 1;
    }
  });

  const uniqueDepartmentsList = Object.keys(deptStats);

  // Filter list of appointments based on Search term and Select Filters
  const filteredAppointments = appointments.filter((app) => {
    const matchesSearch = app.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          app.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (app.symptoms && app.symptoms.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'All' ? true : app.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' ? true : app.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="bg-slate-50/50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Page title with refresh simulator */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1.5">
            <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              Control Panel
            </span>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight mt-1 flex items-center gap-2">
              Medora Administration Panel <Sparkles className="h-6 w-6 text-indigo-500" />
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm">
              Live clinic triage metrics, smart prioritization stats, and patient queue states.
            </p>
          </div>

          <div className="text-xs text-slate-400 font-semibold flex items-center gap-2">
            <RefreshCw className="h-4 w-4 animate-spin text-indigo-500" /> Live Data Synchronization
          </div>
        </div>

        {/* Dashboard Analytics indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <DashboardCard
            title="Total Registered Patients"
            value={totalPatients}
            icon={Users}
            colorClass="indigo"
            subtitle="Persistent Local Users"
          />
          <DashboardCard
            title="Total Bookings Scheduled"
            value={totalAppointments}
            icon={Calendar}
            colorClass="blue"
            subtitle="Queue database items"
          />
          <DashboardCard
            title="High Priority Urgent Cases"
            value={highPriorityCases}
            icon={AlertOctagon}
            colorClass="red"
            subtitle="Awaiting immediate triaging"
          />
        </div>

        {/* Department-wise Statistics Breakdown */}
        <section className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
          <div className="border-b border-slate-50 pb-3">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Department Wise Queue Load</h3>
            <p className="text-slate-400 text-xs mt-0.5">Automated priority assignments mapped per clinic team.</p>
          </div>

          {uniqueDepartmentsList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {uniqueDepartmentsList.map((deptName) => {
                const stats = deptStats[deptName];
                return (
                  <div key={deptName} className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 space-y-3">
                    <span className="text-xs font-bold text-slate-700 block truncate">{deptName}</span>
                    <div className="grid grid-cols-3 gap-1 text-center">
                      <div className="bg-white py-1.5 px-1 rounded-lg border border-slate-100">
                        <span className="text-[9px] text-slate-400 font-bold block">TOTAL</span>
                        <span className="text-sm font-extrabold text-slate-800">{stats.count}</span>
                      </div>
                      <div className="bg-red-50 py-1.5 px-1 rounded-lg border border-red-100">
                        <span className="text-[9px] text-red-500 font-bold block">HIGH</span>
                        <span className="text-sm font-extrabold text-red-700">{stats.high}</span>
                      </div>
                      <div className="bg-blue-50 py-1.5 px-1 rounded-lg border border-blue-100">
                        <span className="text-[9px] text-blue-500 font-bold block">ACTIVE</span>
                        <span className="text-sm font-extrabold text-blue-700">{stats.active}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-6 text-slate-400 text-xs font-medium">
              No department assignments recorded yet. Book slots to generate analytics.
            </div>
          )}
        </section>

        {/* Advanced Filters & Table */}
        <section className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-6">

          {/* Controls bar */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between border-b border-slate-100 pb-5">
            <div className="w-full md:w-72 relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by patient, symptoms, or ID..."
                className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all"
              />
            </div>

            <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
                <SlidersHorizontal className="h-4 w-4 text-slate-400" /> Filters:
              </div>

              {/* Status Selector */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1.5 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              {/* Priority Selector */}
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="px-3 py-1.5 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                <option value="All">All Priorities</option>
                <option value="High">High (Critical)</option>
                <option value="Medium">Medium (Attention)</option>
                <option value="Low">Low (Routine)</option>
              </select>
            </div>
          </div>

          {/* Core appointments queue table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Appointment Info</th>
                  <th className="py-3 px-4">Patient details</th>
                  <th className="py-3 px-4">Symptoms</th>
                  <th className="py-3 px-4 text-center">Triage Priority</th>
                  <th className="py-3 px-4 text-center">Date & Time</th>
                  <th className="py-3 px-4 text-center">Status</th>
                  <th className="py-3 px-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs">
                {filteredAppointments.length > 0 ? (
                  filteredAppointments.map((app) => (
                    <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                      {/* ID / Dept */}
                      <td className="py-4.5 px-4 font-semibold text-slate-800 space-y-0.5">
                        <span className="font-extrabold text-blue-600 block">{app.id}</span>
                        <span className="text-[10px] text-slate-400 block font-normal">{app.department}</span>
                      </td>

                      {/* Patient */}
                      <td className="py-4.5 px-4">
                        <span className="font-bold text-slate-800 block">{app.patientName}</span>
                        <span className="text-[10px] text-slate-400 block">{app.age} yrs, {app.gender}</span>
                      </td>

                      {/* Symptoms */}
                      <td className="py-4.5 px-4 max-w-xs">
                        <p className="text-slate-600 truncate font-medium" title={app.symptoms}>
                          {app.symptoms}
                        </p>
                      </td>

                      {/* Priority */}
                      <td className="py-4.5 px-4 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                          app.priority === 'High' ? 'bg-red-500 text-white' :
                          app.priority === 'Medium' ? 'bg-amber-100 text-amber-800' :
                          'bg-blue-50 text-blue-700'
                        }`}>
                          {app.priorityLabel}
                        </span>
                      </td>

                      {/* Date & Time */}
                      <td className="py-4.5 px-4 text-center text-slate-600 font-semibold space-y-0.5">
                        <span className="block">{app.appointmentDate}</span>
                        <span className="text-[10px] text-slate-400 block font-normal">{app.appointmentTime}</span>
                      </td>

                      {/* Status */}
                      <td className="py-4.5 px-4 text-center">
                        <select
                          value={app.status}
                          onChange={(e) => onUpdateStatus(app.id, e.target.value)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold border focus:outline-none focus:ring-2 focus:ring-blue-100 ${
                            app.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                            app.status === 'Completed' ? 'bg-slate-100 text-slate-700 border-slate-200' :
                            app.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-100' :
                            'bg-amber-50 text-amber-700 border-amber-100'
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="py-4.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setSelectedAppointment(app)}
                            className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View AI details"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          {app.status !== 'Cancelled' && (
                            <button
                              onClick={() => onCancel(app.id)}
                              className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                              title="Cancel Ticket"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-12 text-slate-400 font-medium">
                      No matching queue listings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Modal for detailed diagnostics preview */}
        {selectedAppointment && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-100 shadow-2xl space-y-6 relative">
              <div className="border-b border-slate-100 pb-3">
                <span className="text-[10px] text-blue-600 font-bold block uppercase tracking-widest">
                  Diagnostic Analyzer Slip
                </span>
                <h3 className="text-xl font-extrabold text-slate-800">
                  Appointment: {selectedAppointment.id}
                </h3>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-normal uppercase tracking-wider">Patient Name</span>
                    <span className="text-slate-800">{selectedAppointment.patientName} ({selectedAppointment.age}, {selectedAppointment.gender})</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-normal uppercase tracking-wider">Triage Level</span>
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      selectedAppointment.priority === 'High' ? 'bg-red-500 text-white animate-pulse' :
                      selectedAppointment.priority === 'Medium' ? 'bg-amber-100 text-amber-800' :
                      'bg-blue-50 text-blue-700'
                    }`}>
                      {selectedAppointment.priorityLabel}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-normal uppercase tracking-wider">Recommended Clinic</span>
                    <span className="text-slate-800">{selectedAppointment.department}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-normal uppercase tracking-wider">Target Doctor</span>
                    <span className="text-slate-800">{selectedAppointment.specialist}</span>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-1.5 text-xs">
                  <span className="font-bold text-slate-700 flex items-center gap-1">
                    <AlertTriangle className="h-4 w-4 text-blue-500" />
                    Patient Symptom Description:
                  </span>
                  <p className="text-slate-600 leading-relaxed italic">
                    "{selectedAppointment.symptoms}"
                  </p>
                </div>

                {selectedAppointment.advice && (
                  <div className="bg-blue-50/50 border border-blue-50/80 rounded-2xl p-4 space-y-1.5 text-xs">
                    <span className="font-bold text-blue-900 flex items-center gap-1">
                      <CheckCircle className="h-4 w-4 text-emerald-500" />
                      Assigned Safety Advice:
                    </span>
                    <p className="text-slate-600 leading-relaxed">
                      {selectedAppointment.advice}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setSelectedAppointment(null)}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                >
                  Close Diagnostic Card
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
