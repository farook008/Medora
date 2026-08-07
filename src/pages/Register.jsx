import React, { useState } from 'react';
import { Storage } from '../utils/localStorage';
import { User, Mail, Lock, Phone, RefreshCw, CheckCircle, Shield } from 'lucide-react';

export default function Register({ onRegisterSuccess, navigateTo }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    isAdmin: false, // Optional tick for testing dashboards
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{7,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid contact phone';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate account registration with storage saving
    setTimeout(() => {
      const users = Storage.getUsers();
      const alreadyExists = users.some(
        (u) => u.email.toLowerCase() === formData.email.toLowerCase()
      );

      if (alreadyExists) {
        setErrors({ email: 'This email is already registered' });
        setIsSubmitting(false);
        return;
      }

      const newUser = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        isAdmin: formData.isAdmin,
      };

      Storage.saveUser(newUser);
      setSuccess(true);
      setIsSubmitting(false);

      setTimeout(() => {
        // Automatically log them in after registration
        Storage.setCurrentUser(newUser);
        onRegisterSuccess(newUser);
      }, 1500);
    }, 800);
  };

  if (success) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full p-8 text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center border border-emerald-100">
            <CheckCircle className="h-10 w-10 animate-bounce" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Account Created!</h2>
          <p className="text-slate-500 text-xs sm:text-sm">
            Welcome to Medora, <strong>{formData.name}</strong>. Your account has been registered successfully.
          </p>
          <div className="pt-4 flex items-center justify-center gap-2 text-xs text-blue-600 font-bold">
            <RefreshCw className="h-4 w-4 animate-spin" /> Logging you in automatically...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full p-6 sm:p-10 space-y-6 relative overflow-hidden">

        {/* Top design bubble */}
        <div className="absolute -top-10 -left-10 w-24 h-24 bg-indigo-50 rounded-full blur-xl opacity-80"></div>

        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Create Account</h2>
          <p className="text-slate-500 text-xs">Join Medora today for prioritized slot scheduling and waitlist diagnostics.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <User className="h-4 w-4 text-slate-400" /> Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Jane Doe"
              className={`w-full px-4 py-2 rounded-xl border ${
                errors.name ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
              } focus:outline-none focus:ring-4 transition-all text-sm`}
            />
            {errors.name && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Mail className="h-4 w-4 text-slate-400" /> Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. jane@example.com"
              className={`w-full px-4 py-2 rounded-xl border ${
                errors.email ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
              } focus:outline-none focus:ring-4 transition-all text-sm`}
            />
            {errors.email && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Phone className="h-4 w-4 text-slate-400" /> Contact Number
            </label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="e.g. +1 555 123 4567"
              className={`w-full px-4 py-2 rounded-xl border ${
                errors.phone ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
              } focus:outline-none focus:ring-4 transition-all text-sm`}
            />
            {errors.phone && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.phone}</p>}
          </div>

          {/* Password Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-slate-400" /> Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="6+ characters"
                className={`w-full px-4 py-2 rounded-xl border ${
                  errors.password ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
                } focus:outline-none focus:ring-4 transition-all text-sm`}
              />
              {errors.password && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Repeat password"
                className={`w-full px-4 py-2 rounded-xl border ${
                  errors.confirmPassword ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
                } focus:outline-none focus:ring-4 transition-all text-sm`}
              />
              {errors.confirmPassword && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.confirmPassword}</p>}
            </div>
          </div>

          {/* Admin Toggle */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center gap-3">
            <input
              type="checkbox"
              id="isAdmin"
              name="isAdmin"
              checked={formData.isAdmin}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded"
            />
            <label htmlFor="isAdmin" className="text-xs font-semibold text-slate-700 cursor-pointer flex items-center gap-1.5 select-none">
              <Shield className="h-4 w-4 text-indigo-500 shrink-0" />
              Register as Clinic Administrator Account (Enables Admin Dashboard views)
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" /> Securing Account...
              </>
            ) : (
              'Create My Account'
            )}
          </button>
        </form>

        {/* Login fallback */}
        <div className="text-center">
          <p className="text-xs text-slate-500">
            Already have an account?{' '}
            <button
              onClick={() => navigateTo('Login')}
              className="text-blue-600 hover:underline font-bold"
            >
              Log In Instead
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
