import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BookAppointment from './pages/BookAppointment';
import PatientDashboard from './pages/PatientDashboard';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import { Storage } from './utils/localStorage';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [currentPage, setCurrentPage] = useState('Home');

  // Load initial data from Local Storage
  useEffect(() => {
    const user = Storage.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }

    const apps = Storage.getAppointments();
    setAppointments(apps);
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setCurrentPage('Home');
  };

  const handleRegister = (user) => {
    setCurrentUser(user);
    setCurrentPage('Home');
  };

  const handleLogout = () => {
    Storage.setCurrentUser(null);
    setCurrentUser(null);
    setCurrentPage('Home');
  };

  const handleNewAppointment = (newApp) => {
    const updated = [...appointments, newApp];
    Storage.saveAppointments(updated);
    setAppointments(updated);
    // Switch to dashboard after booking
    setTimeout(() => {
      setCurrentPage('PatientDashboard');
    }, 1500);
  };

  const handleCancelAppointment = (id) => {
    const updated = appointments.map((app) => {
      if (app.id === id) {
        return { ...app, status: 'Cancelled' };
      }
      return app;
    });
    Storage.saveAppointments(updated);
    setAppointments(updated);
  };

  const handleUpdateAppointmentDate = (id, newDate) => {
    const updated = appointments.map((app) => {
      if (app.id === id) {
        return { ...app, appointmentDate: newDate };
      }
      return app;
    });
    Storage.saveAppointments(updated);
    setAppointments(updated);
  };

  const handleUpdateAppointmentStatus = (id, newStatus) => {
    const updated = appointments.map((app) => {
      if (app.id === id) {
        return { ...app, status: newStatus };
      }
      return app;
    });
    Storage.saveAppointments(updated);
    setAppointments(updated);
  };

  // Safe navigation wrapper
  const navigateTo = (pageName) => {
    setCurrentPage(pageName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Simple client-side router mapping
  const renderPage = () => {
    switch (currentPage) {
      case 'About':
        return <About navigateTo={navigateTo} />;
      case 'Login':
        return <Login onLoginSuccess={handleLogin} navigateTo={navigateTo} />;
      case 'Register':
        return <Register onRegisterSuccess={handleRegister} navigateTo={navigateTo} />;
      case 'BookAppointment':
        return (
          <BookAppointment
            currentUser={currentUser}
            onBookingCreated={handleNewAppointment}
          />
        );
      case 'PatientDashboard':
        return (
          <PatientDashboard
            currentUser={currentUser}
            appointments={appointments}
            onCancel={handleCancelAppointment}
            onUpdateDate={handleUpdateAppointmentDate}
            navigateTo={navigateTo}
          />
        );
      case 'AdminDashboard':
        return (
          <AdminDashboard
            currentUser={currentUser}
            appointments={appointments}
            onUpdateStatus={handleUpdateAppointmentStatus}
            onCancel={handleCancelAppointment}
            navigateTo={navigateTo}
          />
        );
      case 'Home':
      default:
        return <Home currentUser={currentUser} navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/30 font-sans">
      <Navbar
        currentUser={currentUser}
        onLogout={handleLogout}
        navigateTo={navigateTo}
        currentPage={currentPage}
      />

      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer navigateTo={navigateTo} />
    </div>
  );
}
