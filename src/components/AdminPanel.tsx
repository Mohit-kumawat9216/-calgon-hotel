import React, { useState } from "react";
import { LogOut, Calendar, ShieldCheck, Mail, Phone, Filter, Search, RefreshCw, KeyRound, Check, AlertCircle, Trash2 } from "lucide-react";
import { Booking } from "../types";
import { HOTEL_INFO } from "../data";

interface AdminPanelProps {
  bookings: Booking[];
  onUpdatePaymentStatus: (id: string, status: "Paid" | "Pending") => void;
  onDeleteBooking: (id: string) => void;
  onClose: () => void;
}

export default function AdminPanel({
  bookings,
  onUpdatePaymentStatus,
  onDeleteBooking,
  onClose,
}: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Login form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRoom, setFilterRoom] = useState<string>("All");

  // Custom modal-based delete confirmation (to bypass sandboxed browser iframe dialog limits)
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // DEMO CREDENTIALS:
  // email: "mohitkumawat2311@gmail.com"
  // password: "admin123"
  // NOTE: This is a static placeholder credential set and MUST be changed & secured via enterprise database auth / tokens before going live inside operational web containers.
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "mohitkumawat2311@gmail.com" && password === "admin123") {
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Invalid administrator credentials. Access Denied.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEmail("");
    setPassword("");
  };

  // Filter bookings list based on search and selected room type
  const filteredBookings = bookings.filter((bk) => {
    const matchesSearch =
      bk.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bk.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bk.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bk.phoneNumber.includes(searchQuery) ||
      bk.idProofNumber.includes(searchQuery);

    const matchesRoom = filterRoom === "All" || bk.roomType === filterRoom;

    return matchesSearch && matchesRoom;
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16 px-4 sm:px-6 lg:px-8 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto">
        
        {/* NOT LOGGED IN: SECURITY LOGIN PORTAL */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto bg-white rounded-2xl border-2 border-slate-100 shadow-2xl p-8 sm:p-10 mt-12 animate-scale-up">
            <div className="text-center mb-8">
              <div className="inline-flex p-3 bg-gold/10 rounded-full text-gold mb-3 border border-gold/30">
                <KeyRound className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-black font-serif text-slate-800 tracking-wider uppercase">
                ADMIN CONSOLE
              </h2>
              <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">
                Authorized Staff Access Only
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-6">
              {/* Email field */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark mb-1.5 flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-gold" />
                  <span>Admin Email</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="mohitkumawat2311@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-slate-200 focus:border-gold rounded-lg text-sm font-bold focus:outline-none"
                  id="admin-email"
                />
              </div>

              {/* Password field */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark mb-1.5 flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                  <span>Staff Password</span>
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-slate-200 focus:border-gold rounded-lg text-sm font-bold focus:outline-none"
                  id="admin-password"
                />
              </div>

              {/* Error messages */}
              {loginError && (
                <div className="flex gap-2 items-center text-xs text-red-600 font-bold uppercase bg-red-50 p-3 rounded-lg border border-red-100">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              {/* Action buttons */}
              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="submit"
                  className="w-full bg-dark hover:bg-gold hover:text-dark text-gold font-bold text-xs uppercase tracking-widest py-4 rounded-lg transition-colors cursor-pointer"
                  id="btn-admin-submit-login"
                >
                  Authorize System
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full text-center text-xs font-bold text-gray-400 hover:text-dark uppercase tracking-wider transition-colors cursor-pointer"
                  id="btn-admin-cancel-login"
                >
                  Cancel & Exit Portal
                </button>
              </div>
            </form>

            <div className="mt-8 border-t border-slate-100 pt-6 text-[10px] text-slate-400 font-bold uppercase text-center leading-relaxed">
              🔑 Demo hint: admin credential config is defined in <code className="text-dark bg-slate-50 px-1.5 py-0.5 rounded">mohitkumawat2311@gmail.com</code> / <code className="text-dark bg-slate-50 px-1.5 py-0.5 rounded">admin123</code>.
            </div>
          </div>
        ) : (
          
          /* LOGGED IN: SECURE RESERVATION DASHBOARD PANEL */
          <div className="space-y-8 animate-fade-in">
            {/* Top Command Action Header */}
            <div className="bg-white rounded-2xl border-2 border-slate-100 p-6 flex flex-col md:flex-row justify-between items-center gap-6 shadow-md">
              <div className="text-left">
                <div className="flex items-center gap-2 text-xs font-bold text-gold uppercase tracking-widest">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                  <span>Secure Server Active</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-serif tracking-tight text-slate-800 uppercase mt-1">
                  CALGON BOOKINGS CONSOLE
                </h2>
                <p className="text-slate-400 text-xs font-bold uppercase">
                  Connected operator: <span className="text-slate-600">{email}</span>
                </p>
              </div>

              {/* Header Right Actions */}
              <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                <button
                  onClick={onClose}
                  className="px-4 py-2.5 border-2 border-dark text-dark hover:bg-slate-50 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                  id="btn-admin-view-site"
                >
                  View live site
                </button>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                  id="btn-admin-logout"
                >
                  <LogOut className="w-4 h-4" />
                  <span>De-authorize</span>
                </button>
              </div>
            </div>

            {/* CONTROL BAR: SEARCH, ROOM TYPE FILTERS, STATISTICS */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Left filter / search widget */}
              <div className="lg:col-span-3 bg-white rounded-2xl border-2 border-slate-100 p-5 shadow-xs flex flex-col sm:flex-row gap-4 justify-between items-center">
                {/* Search query input */}
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search name, ID proof, phone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border-2 border-slate-200 focus:border-gold rounded-lg text-xs font-bold uppercase focus:outline-none"
                    id="table-search"
                  />
                </div>

                {/* Dropdown room selection filter */}
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Filter className="w-4 h-4 text-slate-400" />
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Suite:</span>
                  <select
                    value={filterRoom}
                    onChange={(e) => setFilterRoom(e.target.value)}
                    className="px-3 py-2 border-2 border-slate-200 focus:border-gold rounded-lg text-xs font-bold uppercase focus:outline-none bg-white"
                    id="table-room-filter"
                  >
                    <option value="All">All Categories</option>
                    <option value="1 BHK">1 BHK</option>
                    <option value="2 BHK">2 BHK</option>
                    <option value="3 BHK">3 BHK</option>
                  </select>
                </div>
              </div>

              {/* Statistics widget Panel */}
              <div className="bg-white rounded-2xl border-2 border-gold/40 p-5 shadow-xs flex justify-around items-center text-center">
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Total Count</h4>
                  <p className="text-2xl font-black text-dark">{filteredBookings.length}</p>
                </div>
                <div className="w-px h-10 bg-slate-200" />
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Paid Bookings</h4>
                  <p className="text-2xl font-black text-green-600">
                    {filteredBookings.filter((b) => b.paymentStatus === "Paid").length}
                  </p>
                </div>
              </div>
            </div>

            {/* TABULAR GUEST BOOKINGS LISTING (Main request requirement) */}
            <div className="bg-white rounded-2xl border-2 border-slate-100 shadow-xl overflow-hidden animate-scale-up">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/55 flex justify-between items-center flex-wrap gap-2">
                <h3 className="text-sm font-extrabold text-slate-800 tracking-wider uppercase font-serif">
                  Guest Registry Ledger
                </h3>
                <span className="bg-gold/15 text-dark border border-gold/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md">
                  Showing {filteredBookings.length} records
                </span>
              </div>

              {filteredBookings.length === 0 ? (
                <div className="py-20 text-center space-y-3">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">No matching hotel bookings found.</p>
                  <p className="text-slate-400 text-[10px] uppercase font-bold">Try revising filters or search keywords.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200" id="bookings-ledger-table">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                          Booking ID & Date
                        </th>
                        <th className="px-6 py-4 text-left text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                          Guest Information
                        </th>
                        <th className="px-6 py-4 text-left text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                          Stay Dates / Room type
                        </th>
                        <th className="px-6 py-4 text-left text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                          ID Proof Details (Protected)
                        </th>
                        <th className="px-6 py-4 text-left text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                          Transaction Status
                        </th>
                        <th className="px-6 py-4 text-right text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                      {filteredBookings.map((bk) => (
                        <tr key={bk.id} className="hover:bg-slate-50/50 transition-colors">
                          {/* Col 1 */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="font-mono text-xs font-black text-slate-700 bg-slate-100 px-2 py-1 rounded">
                              {bk.id}
                            </span>
                            <div className="text-[10px] text-slate-400 uppercase font-black mt-1">
                              Created: {bk.bookingDate}
                            </div>
                          </td>

                          {/* Col 2 */}
                          <td className="px-6 py-4">
                            <div className="text-xs font-extrabold text-slate-800 uppercase">{bk.fullName}</div>
                            <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-bold mt-1 uppercase">
                              <Phone className="w-3 h-3 text-gold" />
                              <span>{bk.phoneNumber}</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-bold lowercase mt-0.5">
                              <Mail className="w-3 h-3 text-slate-300" />
                              <span>{bk.email}</span>
                            </div>
                          </td>

                          {/* Col 3 */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-xs font-extrabold text-slate-800">
                              {bk.roomType} Suite
                            </div>
                            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1 flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-gold" />
                              <span>
                                {bk.checkInDate} to {bk.checkOutDate}
                              </span>
                            </div>
                            <div className="text-[10px] text-slate-400 font-bold mt-0.5 uppercase">
                              {bk.numberOfGuests} {bk.numberOfGuests === 1 ? "Guest" : "Guests"}
                            </div>
                          </td>

                          {/* Col 4 (Secure storage proof of ID details) */}
                          <td className="px-6 py-4">
                            <span className="bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 text-[10px] font-bold rounded-md uppercase tracking-wider">
                              {bk.idProofType}
                            </span>
                            <div className="font-mono text-xs font-bold text-slate-700 tracking-wide mt-1.5 uppercase select-all">
                              {bk.idProofNumber}
                            </div>
                          </td>

                          {/* Col 5 */}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex flex-col items-start gap-1">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                                  bk.paymentStatus === "Paid"
                                    ? "bg-green-100 text-green-800 border border-green-200"
                                    : "bg-amber-100 text-amber-800 border border-amber-200"
                                }`}
                              >
                                {bk.paymentStatus}
                              </span>
                              {bk.paymentMethod && (
                                <span className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">
                                  Method: {bk.paymentMethod}
                                </span>
                              )}
                            </div>
                          </td>

                          {/* Col 6 */}
                          <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-bold">
                            <div className="flex gap-2 justify-end items-center">
                              {/* Toggle Payment state */}
                              <button
                                onClick={() =>
                                  onUpdatePaymentStatus(
                                    bk.id,
                                    bk.paymentStatus === "Paid" ? "Pending" : "Paid"
                                  )
                                }
                                title="Toggle Payment"
                                className="p-1.5 bg-slate-100 hover:bg-gold text-slate-600 hover:text-dark rounded transition-colors cursor-pointer"
                              >
                                <RefreshCw className="w-3.5 h-3.5" />
                              </button>

                              {/* Delete client reservation */}
                              <button
                                onClick={() => setDeleteTargetId(bk.id)}
                                title="Cancel Reservation"
                                className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Admin Warning panel info */}
            <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-5 text-left text-xs text-amber-800 font-semibold space-y-1">
              <p className="font-extrabold uppercase tracking-wider">⚠️ BACK-END SECURITY WARNING STATEMENT:</p>
              <p className="uppercase text-[11px] tracking-wide leading-relaxed">
                Currently operating within simulated Sandboxed Client Storage state. To transition to a live operational portal, bind this state to Firebase Auth / Firestore or Cloud SQL database, secure the admin route endpoint via custom middleware controllers, and encrypt user identifiers via cryptographic algorithms.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Rich Beautiful Custom Confirm Dialog Modal */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl border-2 border-slate-100 shadow-2xl p-6 sm:p-8 max-w-md w-full animate-scale-up text-left relative">
            <div className="inline-flex p-3 bg-red-50 text-red-600 rounded-full mb-4 border border-red-200">
              <AlertCircle className="w-6 h-6" />
            </div>
            
            <h3 className="text-xl font-black font-serif text-slate-800 uppercase tracking-wide">
              Cancel Reservation?
            </h3>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mt-1">
              PROCEED WITH SECURITY CAUTION
            </p>
            
            <p className="text-gray-600 text-sm mt-4 font-bold leading-relaxed">
              Are you sure you want to permanently cancel and delete reservation ID <span className="font-mono text-xs text-red-700 bg-red-50 border border-red-100 px-1.5 py-0.5 rounded font-black">{deleteTargetId}</span>? This action is immediate and non-reversible.
            </p>

            <div className="flex gap-3 mt-6 justify-end">
              <button
                type="button"
                onClick={() => setDeleteTargetId(null)}
                className="px-5 py-3 text-xs font-black uppercase tracking-widest text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer focus:outline-none"
              >
                No, Back
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteBooking(deleteTargetId);
                  setDeleteTargetId(null);
                }}
                className="px-5 py-3 text-xs font-black uppercase tracking-widest text-white bg-red-600 hover:bg-red-700 rounded-lg transition-all cursor-pointer shadow-md shadow-red-200 hover:shadow-lg focus:outline-none"
              >
                Yes, Cancel Reservation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
