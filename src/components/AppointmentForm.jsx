import React, { useState, useEffect } from 'react';
import { analyzeSymptoms } from '../utils/symptomAnalyzer';
import RecommendationCard from './RecommendationCard';
import { Calendar, Clock, User, Phone, Brain, CheckCircle2, RefreshCw } from 'lucide-react';

export default function AppointmentForm({ defaultPatientName = '', onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    patientName: defaultPatientName,
    age: '',
    gender: 'Male',
    phone: '',
    symptoms: '',
    appointmentDate: '',
    appointmentTime: '',
  });

  const [errors, setErrors] = useState({});
  const [analysis, setAnalysis] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successBooking, setSuccessBooking] = useState(null);

  // Analyze symptoms dynamically as they type
  useEffect(() => {
    if (formData.symptoms.trim().length >= 3) {
      const result = analyzeSymptoms(formData.symptoms);
      setAnalysis(result);
    } else {
      setAnalysis(null);
    }
  }, [formData.symptoms]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear errors as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.patientName.trim()) newErrors.patientName = 'Patient name is required';
    if (!formData.age || isNaN(formData.age) || Number(formData.age) <= 0) {
      newErrors.age = 'Please enter a valid age';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.symptoms.trim()) {
      newErrors.symptoms = 'Symptom description is required';
    }
    if (!formData.appointmentDate) newErrors.appointmentDate = 'Please select an appointment date';
    if (!formData.appointmentTime) newErrors.appointmentTime = 'Please select a preferred time';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate booking with a slight delay
    setTimeout(() => {
      const finalAnalysis = analyzeSymptoms(formData.symptoms);
      const appointmentId = 'MED-' + Math.floor(100000 + Math.random() * 900000);
      const tokenNumber = Math.floor(100 + Math.random() * 900);

      const bookingInfo = {
        id: appointmentId,
        token: tokenNumber,
        ...formData,
        ...finalAnalysis,
        status: 'Pending', // Pending, Confirmed, Completed, Cancelled
        createdAt: new Date().toISOString(),
      };

      setSuccessBooking(bookingInfo);
      setIsSubmitting(false);

      if (onSubmitSuccess) {
        onSubmitSuccess(bookingInfo);
      }
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      patientName: defaultPatientName,
      age: '',
      gender: 'Male',
      phone: '',
      symptoms: '',
      appointmentDate: '',
      appointmentTime: '',
    });
    setAnalysis(null);
    setSuccessBooking(null);
    setErrors({});
  };

  if (successBooking) {
    return (
      <div className="bg-white border border-slate-100 rounded-2xl shadow-xl p-6 sm:p-8 text-center max-w-lg mx-auto animate-fade-in">
        <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-4 border border-emerald-100">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Appointment Booked Successfully</h2>
        <p className="text-sm text-slate-500 mt-1">Thank you for choosing Medora. Your scheduling details are ready.</p>

        {/* Confirmation Slip */}
        <div className="mt-6 bg-slate-50 border border-slate-100 rounded-xl p-5 text-left space-y-3 font-medium">
          <div className="flex justify-between border-b border-slate-200 pb-2.5">
            <span className="text-xs text-slate-500">APPOINTMENT ID</span>
            <span className="text-sm font-bold text-blue-600">{successBooking.id}</span>
          </div>
          <div className="flex justify-between border-b border-slate-200 pb-2.5">
            <span className="text-xs text-slate-500">TOKEN NUMBER</span>
            <span className="text-lg font-extrabold text-slate-800">#{successBooking.token}</span>
          </div>
          <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-2.5">
            <div>
              <span className="text-[10px] text-slate-500 block">PATIENT</span>
              <span className="text-xs text-slate-800">{successBooking.patientName} ({successBooking.age}, {successBooking.gender})</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">CONTACT</span>
              <span className="text-xs text-slate-800">{successBooking.phone}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-2.5">
            <div>
              <span className="text-[10px] text-slate-500 block">DEPARTMENT</span>
              <span className="text-xs text-slate-800 font-semibold">{successBooking.department}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">SPECIALIST</span>
              <span className="text-xs text-slate-800 font-semibold">{successBooking.specialist}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-2.5">
            <div>
              <span className="text-[10px] text-slate-500 block">DATE & TIME</span>
              <span className="text-xs text-slate-800">{successBooking.appointmentDate} at {successBooking.appointmentTime}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block">PRIORITY</span>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                successBooking.priority === 'High' ? 'bg-red-50 text-red-700 border border-red-100' :
                successBooking.priority === 'Medium' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                'bg-blue-50 text-blue-700 border border-blue-100'
              }`}>
                {successBooking.priorityLabel}
              </span>
            </div>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block">AI HEALTH ADVICE</span>
            <p className="text-xs text-slate-600 leading-relaxed font-normal mt-1 italic">{successBooking.advice}</p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
        >
          <RefreshCw className="h-4 w-4" /> Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Form Form */}
      <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-2xl shadow-xl border border-slate-100 p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-2xl font-extrabold text-slate-800">Book Your Slot</h2>
          <p className="text-slate-500 text-xs mt-1">Please provide accurate health indicators so Medora can accurately diagnose and prioritize your appointment.</p>
        </div>

        {/* Input row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <User className="h-3.5 w-3.5 text-slate-400" /> Patient Full Name
            </label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              placeholder="e.g. John Doe"
              className={`w-full px-4 py-2.5 rounded-xl border ${
                errors.patientName ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
              } focus:outline-none focus:ring-4 transition-all text-sm`}
            />
            {errors.patientName && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.patientName}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Age
              </label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Years"
                min="1"
                max="120"
                className={`w-full px-3 py-2.5 rounded-xl border ${
                  errors.age ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
                } focus:outline-none focus:ring-4 transition-all text-sm`}
              />
              {errors.age && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.age}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Gender
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-2 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm bg-white"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Input row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-slate-400" /> Phone Number
            </label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. +1 555 123 4567"
              className={`w-full px-4 py-2.5 rounded-xl border ${
                errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
              } focus:outline-none focus:ring-4 transition-all text-sm`}
            />
            {errors.phone && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.phone}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-slate-400" /> Date
              </label>
              <input
                type="date"
                name="appointmentDate"
                value={formData.appointmentDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-3 py-2.5 rounded-xl border ${
                  errors.appointmentDate ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
                } focus:outline-none focus:ring-4 transition-all text-sm`}
              />
              {errors.appointmentDate && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.appointmentDate}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-slate-400" /> Time
              </label>
              <input
                type="time"
                name="appointmentTime"
                value={formData.appointmentTime}
                onChange={handleChange}
                className={`w-full px-3 py-2.5 rounded-xl border ${
                  errors.appointmentTime ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
                } focus:outline-none focus:ring-4 transition-all text-sm`}
              />
              {errors.appointmentTime && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.appointmentTime}</p>}
            </div>
          </div>
        </div>

        {/* Symptoms */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1">
            <Brain className="h-3.5 w-3.5 text-blue-500" /> Describe Symptoms
          </label>
          <textarea
            name="symptoms"
            rows="3"
            value={formData.symptoms}
            onChange={handleChange}
            placeholder="Type symptoms (e.g. fever, tooth pain, chest pain, eye discomfort...)"
            className={`w-full px-4 py-3 rounded-xl border ${
              errors.symptoms ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
            } focus:outline-none focus:ring-4 transition-all text-sm`}
          ></textarea>
          <p className="text-slate-400 text-[10px] mt-1">Hint: Try typing "fever", "tooth pain", "chest pain", "joint pain", "rash" or "stomach acidity" for dynamic smart triage recommendations.</p>
          {errors.symptoms && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.symptoms}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
        >
          {isSubmitting ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" /> Analyzing & Booking...
            </>
          ) : (
            'Confirm Appointment Booking'
          )}
        </button>
      </form>

      {/* Right AI feedback */}
      <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Dynamic AI Recommendation</h3>
        <RecommendationCard analysis={analysis} symptomsText={formData.symptoms} />
      </div>
    </div>
  );
}
