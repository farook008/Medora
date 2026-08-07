/**
 * Local Storage Management Helper
 */

const KEYS = {
  USERS: "medora_registered_users",
  CURRENT_USER: "medora_current_user",
  APPOINTMENTS: "medora_appointments",
};

export const Storage = {
  // --- USERS ---
  getUsers() {
    try {
      const data = localStorage.getItem(KEYS.USERS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Failed to parse registered users:", e);
      return [];
    }
  },

  saveUser(user) {
    const users = this.getUsers();
    // Check if user already exists
    const exists = users.some((u) => u.email === user.email);
    if (!exists) {
      users.push(user);
      localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    }
    return true;
  },

  getCurrentUser() {
    try {
      const data = localStorage.getItem(KEYS.CURRENT_USER);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error("Failed to parse current user:", e);
      return null;
    }
  },

  setCurrentUser(user) {
    if (user) {
      localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.CURRENT_USER);
    }
  },

  // --- APPOINTMENTS ---
  getAppointments() {
    try {
      const data = localStorage.getItem(KEYS.APPOINTMENTS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Failed to parse appointments:", e);
      return [];
    }
  },

  saveAppointments(appointments) {
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(appointments));
  },

  addAppointment(appointment) {
    const appointments = this.getAppointments();
    appointments.push(appointment);
    this.saveAppointments(appointments);
    return appointment;
  },

  updateAppointment(updated) {
    const appointments = this.getAppointments();
    const index = appointments.findIndex((a) => a.id === updated.id);
    if (index !== -1) {
      appointments[index] = { ...appointments[index], ...updated };
      this.saveAppointments(appointments);
      return true;
    }
    return false;
  },

  cancelAppointment(id) {
    const appointments = this.getAppointments();
    const index = appointments.findIndex((a) => a.id === id);
    if (index !== -1) {
      appointments[index].status = "Cancelled";
      this.saveAppointments(appointments);
      return true;
    }
    return false;
  }
};
