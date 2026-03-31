import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Appointment, Doctor as DoctorType } from "../types";
import { api } from "../services/mockApi";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "../context/ToastContext";

const DoctorDashboard: React.FC = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState<
    "all" | "booked" | "accepted" | "rejected" | "completed" | "cancelled"
  >("all");
  const [confirmModal, setConfirmModal] = useState<{
    show: boolean;
    appointmentId: string | null;
    action: "accept" | "reject" | null;
    appointmentDetails?: Appointment;
  }>({
    show: false,
    appointmentId: null,
    action: null,
  });

  useEffect(() => {
    loadAppointments();
  }, [user]);

  const loadAppointments = async () => {
    if (user && user.role === "doctor") {
      setLoading(true);
      try {
        const data = await api.getAppointmentsForDoctor(user.id);
        setAppointments(data);
      } catch (error) {
        console.error("Failed to load appointments:", error);
        showToast("❌ Failed to load appointments", "error");
      } finally {
        setLoading(false);
      }
    }
  };

  if (!user || user.role !== "doctor") {
    return null;
  }

  const doctor = user as DoctorType;

  // Filter appointments based on selected status
  const filteredAppointments =
    filterStatus === "all"
      ? appointments
      : appointments.filter((app) => app.status === filterStatus);

  // Sort by date (newest first)
  const sortedAppointments = [...filteredAppointments].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.time}`);
    const dateB = new Date(`${b.date}T${b.time}`);
    return dateB.getTime() - dateA.getTime();
  });

  const handleAccept = (appointmentId: string) => {
    const appointment = appointments.find((a) => a.id === appointmentId);
    setConfirmModal({
      show: true,
      appointmentId,
      action: "accept",
      appointmentDetails: appointment,
    });
  };

  const handleReject = (appointmentId: string) => {
    const appointment = appointments.find((a) => a.id === appointmentId);
    setConfirmModal({
      show: true,
      appointmentId,
      action: "reject",
      appointmentDetails: appointment,
    });
  };

  const confirmAction = async () => {
    if (!confirmModal.appointmentId || !confirmModal.action) return;

    setActionLoading(true);

    try {
      const newStatus =
        confirmModal.action === "accept" ? "accepted" : "rejected";
      await api.updateAppointmentStatus(confirmModal.appointmentId, newStatus);

      // Reload appointments to get fresh data
      await loadAppointments();

      showToast(
        `✅ Appointment ${
          confirmModal.action === "accept" ? "accepted" : "rejected"
        } successfully!`,
        "success"
      );
    } catch (error) {
      console.error("Failed to update appointment:", error);
      showToast("❌ Failed to update appointment", "error");
    } finally {
      setActionLoading(false);
      setConfirmModal({ show: false, appointmentId: null, action: null });
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      booked:
        "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300",
      accepted:
        "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300",
      rejected: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300",
      completed:
        "bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-300",
      cancelled:
        "bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300",
    };

    return (
      <span
        className={`px-3 py-1 text-xs font-semibold rounded-full capitalize ${
          styles[status as keyof typeof styles] || styles.booked
        }`}
      >
        {status}
      </span>
    );
  };

  const stats = {
    pending: appointments.filter((a) => a.status === "booked").length,
    accepted: appointments.filter((a) => a.status === "accepted").length,
    completed: appointments.filter((a) => a.status === "completed").length,
    rejected: appointments.filter((a) => a.status === "rejected").length,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="space-y-8"
    >
      {/* Doctor Profile Card */}
      <div className="flex flex-col sm:flex-row items-center gap-6 p-6 glass-card shadow-lg">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-24 h-24 rounded-full object-cover ring-4 ring-primary/20 shadow-lg"
        />
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-bold text-text-light dark:text-text-dark">
            Welcome, {doctor.name}
          </h1>
          <p className="text-lg text-primary font-semibold">
            {doctor.specialization || doctor.qualification}
          </p>
          <p className="text-text-muted-light dark:text-text-muted-dark mt-1">
            📍 {doctor.location}
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Pending</p>
              <p className="text-3xl font-bold mt-1">{stats.pending}</p>
            </div>
            <div className="bg-white/20 p-3 rounded-lg">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Accepted</p>
              <p className="text-3xl font-bold mt-1">{stats.accepted}</p>
            </div>
            <div className="bg-white/20 p-3 rounded-lg">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-gray-500 to-gray-600 rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-100 text-sm font-medium">Completed</p>
              <p className="text-3xl font-bold mt-1">{stats.completed}</p>
            </div>
            <div className="bg-white/20 p-3 rounded-lg">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm font-medium">Rejected</p>
              <p className="text-3xl font-bold mt-1">{stats.rejected}</p>
            </div>
            <div className="bg-white/20 p-3 rounded-lg">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Appointments Section */}
      <div className="glass-card p-6 shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">
            Your Appointments
          </h2>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                "all",
                "booked",
                "accepted",
                "rejected",
                "completed",
                "cancelled",
              ] as const
            ).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  filterStatus === status
                    ? "bg-primary text-white shadow-lg"
                    : "bg-black/5 dark:bg-white/5 text-text-light dark:text-text-dark hover:bg-black/10 dark:hover:bg-white/10"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Appointments Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="border-b-2 border-white/20 dark:border-white/10">
              <tr>
                <th className="py-3 px-4 text-left font-semibold text-text-muted-light dark:text-text-muted-dark">
                  Patient
                </th>
                <th className="py-3 px-4 text-left font-semibold text-text-muted-light dark:text-text-muted-dark">
                  Date
                </th>
                <th className="py-3 px-4 text-left font-semibold text-text-muted-light dark:text-text-muted-dark">
                  Time
                </th>
                <th className="py-3 px-4 text-left font-semibold text-text-muted-light dark:text-text-muted-dark">
                  Status
                </th>
                <th className="py-3 px-4 text-left font-semibold text-text-muted-light dark:text-text-muted-dark">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-12 text-text-muted-light dark:text-text-muted-dark"
                  >
                    Loading appointments...
                  </td>
                </tr>
              ) : sortedAppointments.length > 0 ? (
                sortedAppointments.map((app) => (
                  <tr
                    key={app.id}
                    className="border-b border-white/20 dark:border-white/10 last:border-b-0 hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors group"
                  >
                    <td className="py-4 px-4 font-medium text-text-light dark:text-text-dark relative">
                      <div className="absolute left-0 top-0 h-full w-1 bg-primary transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-out"></div>
                      {app.patientName}
                    </td>
                    <td className="py-4 px-4 text-text-muted-light dark:text-text-muted-dark">
                      {app.date}
                    </td>
                    <td className="py-4 px-4 text-text-muted-light dark:text-text-muted-dark">
                      {app.time}
                    </td>
                    <td className="py-4 px-4">{getStatusBadge(app.status)}</td>
                    <td className="py-4 px-4">
                      {app.status === "booked" ? (
                        <div className="flex gap-2">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleAccept(app.id)}
                            disabled={actionLoading}
                            className="px-3 py-1.5 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-xs"
                          >
                            ✓ Accept
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleReject(app.id)}
                            disabled={actionLoading}
                            className="px-3 py-1.5 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-xs"
                          >
                            ✗ Reject
                          </motion.button>
                        </div>
                      ) : (
                        <span className="text-text-muted-light dark:text-text-muted-dark text-xs italic">
                          No actions available
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-12 text-text-muted-light dark:text-text-muted-dark"
                  >
                    No {filterStatus !== "all" ? filterStatus : ""} appointments
                    found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmModal.show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
            onClick={() =>
              !actionLoading &&
              setConfirmModal({
                show: false,
                appointmentId: null,
                action: null,
              })
            }
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card p-8 max-w-md w-full shadow-2xl"
            >
              <div className="text-center">
                <div
                  className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                    confirmModal.action === "accept"
                      ? "bg-green-100 dark:bg-green-900/50"
                      : "bg-red-100 dark:bg-red-900/50"
                  }`}
                >
                  {confirmModal.action === "accept" ? (
                    <svg
                      className="w-8 h-8 text-green-600 dark:text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-8 h-8 text-red-600 dark:text-red-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-text-light dark:text-text-dark mb-2">
                  {confirmModal.action === "accept"
                    ? "Accept Appointment?"
                    : "Reject Appointment?"}
                </h3>

                {confirmModal.appointmentDetails && (
                  <div className="bg-black/5 dark:bg-white/5 rounded-lg p-4 mb-6 text-left">
                    <p className="text-sm text-text-muted-light dark:text-text-muted-dark mb-1">
                      Patient Details:
                    </p>
                    <p className="font-semibold text-text-light dark:text-text-dark">
                      {confirmModal.appointmentDetails.patientName}
                    </p>
                    <p className="text-sm text-text-muted-light dark:text-text-muted-dark mt-2">
                      {confirmModal.appointmentDetails.date} at{" "}
                      {confirmModal.appointmentDetails.time}
                    </p>
                  </div>
                )}

                <p className="text-text-muted-light dark:text-text-muted-dark mb-6">
                  {confirmModal.action === "accept"
                    ? "Are you sure you want to accept this appointment? The patient will be notified."
                    : "Are you sure you want to reject this appointment? The patient will be notified."}
                </p>

                <div className="flex gap-3">
                  <button
                    onClick={() =>
                      setConfirmModal({
                        show: false,
                        appointmentId: null,
                        action: null,
                      })
                    }
                    disabled={actionLoading}
                    className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-text-light dark:text-text-dark rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmAction}
                    disabled={actionLoading}
                    className={`flex-1 px-6 py-3 text-white rounded-xl font-semibold transition-colors disabled:opacity-50 ${
                      confirmModal.action === "accept"
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >
                    {actionLoading ? "Processing..." : "Confirm"}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DoctorDashboard;
