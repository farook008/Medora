import React, { useState } from 'react';
import { Storage } from '../utils/localStorage';
import { Lock, Mail, RefreshCw, AlertTriangle, ShieldAlert } from 'lucide-react';

export default function Login({ onLoginSuccess, navigateTo }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setErrorMsg('');
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate database lookup
    setTimeout(() => {
      const users = Storage.getUsers();
      const matched = users.find(
        (u) => u.email.toLowerCase() === formData.email.toLowerCase() && u.password === formData.password
      );

      // Support a default demo admin login too: admin@medora.com / admin123
      const isDemoAdmin =
        formData.email.toLowerCase() === 'admin@medora.com' && formData.password === 'admin123';

      if (matched) {
        Storage.setCurrentUser(matched);
        onLoginSuccess(matched);
      } else if (isDemoAdmin) {
        const adminUser = {
          name: 'Demo System Admin',
          email: 'admin@medora.com',
          isAdmin: true,
          phone: '+1 555 999 0000',
        };
        Storage.saveUser(adminUser); // Ensure it's in list too
        Storage.setCurrentUser(adminUser);
        onLoginSuccess(adminUser);
      } else {
        setErrorMsg('Invalid email or password combination. Please try again.');
        setIsSubmitting(false);
      }
    }, 600);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full p-6 sm:p-10 space-y-8 relative overflow-hidden">

        {/* Decorative corner bubble */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-blue-50 rounded-full blur-xl opacity-80"></div>

        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Welcome Back</h2>
          <p className="text-slate-500 text-xs">Access your Medora account to manage patient records and appointments.</p>
        </div>

        {errorMsg && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex gap-3 text-red-700 text-xs font-semibold">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email field */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Mail className="h-4 w-4 text-slate-400" /> Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g. you@example.com"
              className={`w-full px-4 py-2.5 rounded-xl border ${
                errors.email ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
              } focus:outline-none focus:ring-4 transition-all text-sm`}
            />
            {errors.email && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.email}</p>}
          </div>

          {/* Password field */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Lock className="h-4 w-4 text-slate-400" /> Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={`w-full px-4 py-2.5 rounded-xl border ${
                errors.password ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-blue-200'
              } focus:outline-none focus:ring-4 transition-all text-sm`}
            />
            {errors.password && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 text-sm"
          >
            {isSubmitting ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" /> Verifying Credentials...
              </>
            ) : (
              'Sign In to Account'
            )}
          </button>
        </form>

        {/* Demo login helper widget */}
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-2 text-xs">
          <div className="font-bold text-slate-700 flex items-center gap-1">
            <ShieldAlert className="h-4 w-4 text-indigo-500" />
            Hackathon / Demo Administrator Account:
          </div>
          <div className="text-slate-500 space-y-0.5">
            <p><strong>Email:</strong> admin@medora.com</p>
            <p><strong>Password:</strong> admin123</p>
          </div>
        </div>

        {/* Redirect */}
        <div className="text-center pt-2">
          <p className="text-xs text-slate-500">
            Don't have an account yet?{' '}
            <button
              onClick={() => navigateTo('Register')}
              className="text-blue-600 hover:underline font-bold"
            >
              Register Here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
