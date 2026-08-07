import React from 'react';
import { Heart, User, LogOut, Menu, X, Shield } from 'lucide-react';

export default function Navbar({ currentUser, onLogout, navigateTo, currentPage }) {
  const [isOpen, setIsOpen] = React.useState(false);

  const handleNavClick = (page) => {
    navigateTo(page);
    setIsOpen(false);
  };

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick('Home')}>
            <div className="bg-blue-600 text-white p-2 rounded-xl flex items-center justify-center shadow-md shadow-blue-200">
              <Heart className="h-5 w-5 fill-current" />
            </div>
            <span className="ml-3 text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Medora
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <button
              onClick={() => handleNavClick('Home')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                currentPage === 'Home'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('About')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                currentPage === 'About'
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              About
            </button>

            {currentUser ? (
              <>
                <button
                  onClick={() => handleNavClick('BookAppointment')}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                    currentPage === 'BookAppointment'
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  Book Appointment
                </button>
                <button
                  onClick={() => handleNavClick('PatientDashboard')}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 flex items-center gap-1.5 ${
                    currentPage === 'PatientDashboard'
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  <User className="h-4 w-4" /> Patient Dashboard
                </button>
                {currentUser.isAdmin && (
                  <button
                    onClick={() => handleNavClick('AdminDashboard')}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 flex items-center gap-1.5 ${
                      currentPage === 'AdminDashboard'
                        ? 'bg-indigo-50 text-indigo-600 font-bold'
                        : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/50'
                    }`}
                  >
                    <Shield className="h-4 w-4" /> Admin Panel
                  </button>
                )}
              </>
            ) : null}
          </div>

          {/* Desktop User profile/Login controls */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-4 bg-slate-50 py-1.5 pl-3 pr-2 rounded-full border border-slate-100">
                <div className="text-right">
                  <p className="text-xs font-semibold text-slate-800 leading-tight">
                    {currentUser.name}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    {currentUser.isAdmin ? 'Administrator' : 'Patient'}
                  </p>
                </div>
                <button
                  onClick={onLogout}
                  className="bg-white p-2 rounded-full text-slate-500 hover:text-red-500 hover:bg-red-50 border border-slate-200 shadow-sm transition-all duration-200"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNavClick('Login')}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNavClick('Register')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-blue-100 hover:shadow-lg transition-all"
                >
                  Register
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white shadow-inner animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            <button
              onClick={() => handleNavClick('Home')}
              className={`w-full text-left px-3 py-2 rounded-lg text-base font-semibold transition-all ${
                currentPage === 'Home' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('About')}
              className={`w-full text-left px-3 py-2 rounded-lg text-base font-semibold transition-all ${
                currentPage === 'About' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              About
            </button>

            {currentUser ? (
              <>
                <button
                  onClick={() => handleNavClick('BookAppointment')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-base font-semibold transition-all ${
                    currentPage === 'BookAppointment' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Book Appointment
                </button>
                <button
                  onClick={() => handleNavClick('PatientDashboard')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-base font-semibold transition-all flex items-center gap-2 ${
                    currentPage === 'PatientDashboard' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <User className="h-4 w-4" /> Patient Dashboard
                </button>
                {currentUser.isAdmin && (
                  <button
                    onClick={() => handleNavClick('AdminDashboard')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-base font-semibold transition-all flex items-center gap-2 ${
                      currentPage === 'AdminDashboard' ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Shield className="h-4 w-4" /> Admin Panel
                  </button>
                )}

                {/* Mobile logout/profile info */}
                <div className="border-t border-slate-100 pt-3 mt-3 px-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-slate-800">{currentUser.name}</p>
                      <p className="text-xs text-slate-500">{currentUser.isAdmin ? 'Administrator' : 'Patient'}</p>
                    </div>
                    <button
                      onClick={() => {
                        onLogout();
                        setIsOpen(false);
                      }}
                      className="px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 rounded-lg font-semibold border border-red-200 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="border-t border-slate-100 pt-3 mt-3 px-3 flex flex-col gap-2">
                <button
                  onClick={() => handleNavClick('Login')}
                  className="w-full text-center py-2 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNavClick('Register')}
                  className="w-full text-center py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-md"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
