import React, { useState } from 'react';
import { Calendar, Clock, Phone, Edit, Trash2, BrainCircuit } from 'lucide-react';

export default function AppointmentCard({ appointment, onCancel, onUpdateDate, showPatientInfo = false }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newDate, setNewDate] = useState(appointment.appointmentDate);

  const handleUpdate = () => {
    if (!newDate) return;
    onUpdateDate(appointment.id, newDate);
    setIsEditing(false);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-emerald-50 text-emerald-700 border border-emerald-100';
      case 'Completed':
        return 'bg-slate-100 text-slate-700 border border-slate-200';
      case 'Cancelled':
        return 'bg-red-50 text-red-700 border border-red-100';
      default:
        return 'bg-amber-50 text-amber-700 border border-amber-100';
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-500 text-white font-bold';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 font-bold border border-amber-200';
      default:
        return 'bg-blue-50 text-blue-700 font-bold border border-blue-100';
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow p-5 sm:p-6 space-y-4">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-50 pb-3">
        <div>
          <span className="text-xs text-slate-500 font-semibold tracking-wider">APPOINTMENT ID</span>
          <div className="text-base font-bold text-slate-800 flex items-center gap-2">
            {appointment.id}
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              Token #{appointment.token}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${getStatusBadge(appointment.status)}`}>
            {appointment.status}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getPriorityBadge(appointment.priority)}`}>
            {appointment.priorityLabel}
          </span>
        </div>
      </div>

      {/* Main Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Left Side Info */}
        <div className="space-y-2 text-sm">
          {showPatientInfo && (
            <div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Patient</span>
              <span className="font-semibold text-slate-800">{appointment.patientName} ({appointment.age} yrs, {appointment.gender})</span>
            </div>
          )}
          <div>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Recommended Dept. / Specialist</span>
            <span className="font-bold text-slate-800">{appointment.department}</span>
            <span className="text-xs text-slate-500 block">({appointment.specialist})</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Reported Symptoms</span>
            <p className="text-xs text-slate-600 leading-relaxed italic">"{appointment.symptoms}"</p>
          </div>
        </div>

        {/* Right Side Date/Time */}
        <div className="space-y-3">
          <div className="flex flex-col gap-1 text-slate-700 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
            <div className="flex items-center gap-2 text-xs font-medium">
              <Calendar className="h-4 w-4 text-blue-500" />
              <span>Date:</span>
              <span className="font-bold text-slate-800">{appointment.appointmentDate}</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium mt-1">
              <Clock className="h-4 w-4 text-blue-500" />
              <span>Time:</span>
              <span className="font-bold text-slate-800">{appointment.appointmentTime}</span>
            </div>
            {appointment.phone && (
              <div className="flex items-center gap-2 text-xs font-medium mt-1">
                <Phone className="h-4 w-4 text-blue-500" />
                <span>Contact:</span>
                <span className="text-slate-800 font-semibold">{appointment.phone}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Advice snippet */}
      {appointment.advice && (
        <div className="bg-blue-50/40 rounded-xl p-3 border border-blue-50 flex gap-2.5 items-start">
          <BrainCircuit className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-blue-900 block">AI Health Advice:</span>
            <p className="text-slate-600 leading-relaxed mt-0.5 font-medium">{appointment.advice}</p>
          </div>
        </div>
      )}

      {/* Action Bars */}
      {appointment.status === 'Pending' && (
        <div className="flex flex-wrap items-center justify-between pt-3 border-t border-slate-100 gap-3">
          {isEditing ? (
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="px-3 py-1.5 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              <button
                onClick={handleUpdate}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-medium"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors"
            >
              <Edit className="h-3.5 w-3.5" /> Reschedule Appointment
            </button>
          )}

          {!isEditing && (
            <button
              onClick={() => onCancel(appointment.id)}
              className="px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors ml-auto"
            >
              <Trash2 className="h-3.5 w-3.5" /> Cancel Appointment
            </button>
          )}
        </div>
      )}
    </div>
  );
}
