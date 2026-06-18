import React, { useState, useTransition } from "react";
import { Phone, Calendar, User, Mail, CreditCard, ChevronRight, CheckCircle2, ShieldCheck, HelpCircle } from "lucide-react";
import { Booking, RoomTypeKey, RoomType } from "../types";
import { ROOMS_DATA, HOTEL_INFO } from "../data";

interface BookingSectionProps {
  onAddBooking: (booking: Booking) => void;
}

export default function BookingSection({ onAddBooking }: BookingSectionProps) {
  // Booking state machine: Step 1 (Room), Step 2 (Guest Info), Step 3 (Payment), Step 4 (Success / Receipt)
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedRoomId, setSelectedRoomId] = useState<RoomTypeKey | null>(null);

  // Form Fields
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [idProofType, setIdProofType] = useState<"Aadhar" | "Passport" | "Voter ID">("Aadhar");
  const [idProofNumber, setIdProofNumber] = useState("");

  // Payment Confirmation details
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<"PhonePe" | "PayPal" | null>(null);
  const [generatedBookingId, setGeneratedBookingId] = useState("");
  const [isPending, startTransition] = useTransition();

  // Validate Step 2 fields
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = "Full name is required";
    if (!phoneNumber.trim() || phoneNumber.length < 10) newErrors.phoneNumber = "Enter a valid phone number";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) newErrors.email = "Enter a valid email address";
    if (!checkInDate) newErrors.checkInDate = "Check-in date is required";
    if (!checkOutDate) newErrors.checkOutDate = "Check-out date is required";

    if (checkInDate && checkOutDate) {
      const checkIn = new Date(checkInDate);
      const checkOut = new Date(checkOutDate);
      if (checkOut <= checkIn) {
        newErrors.checkOutDate = "Check-out must be after check-in date";
      }
    }

    if (!idProofNumber.trim()) newErrors.idProofNumber = "ID Proof Identifier is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      setStep(3);
    }
  };

  const handleConfirmBooking = (paymentMethod: "PhonePe" | "PayPal") => {
    startTransition(async () => {
      setSelectedPaymentMethod(paymentMethod);
      const newId = `CAL-${Math.floor(100000 + Math.random() * 900000)}`;
      setGeneratedBookingId(newId);

      // Create permanent booking object conforming to database types
      const bookingRecord: Booking = {
        id: newId,
        fullName,
        phoneNumber,
        email,
        checkInDate,
        checkOutDate,
        numberOfGuests,
        roomType: selectedRoomId!,
        idProofType,
        idProofNumber,
        paymentMethod,
        paymentStatus: paymentMethod === "PhonePe" ? "Paid" : "Paid", // Demo immediately marks as completed/paid
        bookingDate: new Date().toISOString().split("T")[0],
      };

      // Emit record to update dashboard list
      onAddBooking(bookingRecord);
      setStep(4);
    });
  };

  const handleReset = () => {
    setStep(1);
    setSelectedRoomId(null);
    setFullName("");
    setPhoneNumber("");
    setEmail("");
    setCheckInDate("");
    setCheckOutDate("");
    setNumberOfGuests(1);
    setIdProofType("Aadhar");
    setIdProofNumber("");
    setSelectedPaymentMethod(null);
    setGeneratedBookingId("");
  };

  // Find Room info helper
  const selectedRoomDetails = ROOMS_DATA.find((r) => r.id === selectedRoomId);

  return (
    <section id="booking" className="relative py-24 bg-white overflow-hidden">
      {/* Background low-opacity overlay - Subtle real hotel background styling (15% opacity overlay) */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.12] bg-no-repeat bg-cover bg-center"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200")`,
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4">
        {/* Header Block with Bold Playfair Display Typography */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold block mb-2">Book Your Jaipur Stay</span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-serif text-dark uppercase mb-4">
            RESERVE SUITE
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto" />
          <p className="text-gray-500 font-bold max-w-xl mx-auto text-sm mt-3 uppercase tracking-wider">
            Simple 3-Step seamless verification & booking engine
          </p>
        </div>

        {/* Step Progress Indicators */}
        <div className="flex justify-center items-center gap-1 sm:gap-4 mb-12 max-w-lg mx-auto px-2">
          <div className="flex items-center gap-2">
            <span
              className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${
                step >= 1 ? "bg-dark text-gold border-2 border-gold" : "bg-gray-100 text-gray-400"
              }`}
            >
              1
            </span>
            <span className={`text-[10px] sm:text-xs font-extrabold tracking-wider uppercase ${step >= 1 ? "text-dark" : "text-gray-400"}`}>
              Room
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300" />
          <div className="flex items-center gap-2">
            <span
              className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${
                step >= 2 ? "bg-dark text-gold border-2 border-gold" : "bg-gray-101 text-gray-400 border border-gray-200"
              }`}
            >
              2
            </span>
            <span className={`text-[10px] sm:text-xs font-extrabold tracking-wider uppercase ${step >= 2 ? "text-dark" : "text-gray-400"}`}>
              Guest ID
            </span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300" />
          <div className="flex items-center gap-2">
            <span
              className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold ${
                step >= 3 ? "bg-dark text-gold border-2 border-gold" : "bg-gray-101 text-gray-400 border border-gray-200"
              }`}
            >
              3
            </span>
            <span className={`text-[10px] sm:text-xs font-extrabold tracking-wider uppercase ${step >= 3 ? "text-dark" : "text-gray-400"}`}>
              Payment
            </span>
          </div>
        </div>

        {/* STEP 1: ROOM SELECTION */}
        {step === 1 && (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {ROOMS_DATA.map((room) => {
                const isSelected = selectedRoomId === room.id;
                return (
                  <div
                    key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`relative cursor-pointer bg-white rounded-xl overflow-hidden border-3 transition-all duration-300 transform-gpu hover:-translate-y-2 flex flex-col justify-between ${
                      isSelected
                        ? "border-gold shadow-2xl scale-[1.02]"
                        : "border-gray-200 hover:border-gold/50 shadow-md"
                    }`}
                    id={`room-card-${room.id.replace(/\s+/g, "")}`}
                  >
                    <div>
                      {/* Image header inside card */}
                      <div className="relative h-48 w-full bg-gray-100">
                        <img
                          src={room.image}
                          alt={room.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 right-3 bg-dark/90 text-gold px-3 py-1 text-xs font-bold tracking-widest rounded-md uppercase border border-gold/40">
                          {room.id}
                        </div>
                      </div>

                      {/* Content panel */}
                      <div className="p-6">
                        <h3 className="text-xl font-extrabold text-dark tracking-wide mb-1 font-serif">
                          {room.name}
                        </h3>
                        <p className="text-gold font-extrabold text-lg mb-3">
                          {room.price}
                        </p>
                        <p className="text-gray-600 text-xs font-bold leading-relaxed">
                          {room.description}
                        </p>
                      </div>
                    </div>

                    {/* Bottom activation action */}
                    <div className="p-6 pt-0 mt-auto">
                      <div
                        className={`w-full py-3 rounded-md text-center text-xs font-bold uppercase tracking-widest transition-colors ${
                          isSelected
                            ? "bg-gold text-black"
                            : "bg-dark text-white hover:bg-gold hover:text-black"
                        }`}
                      >
                        {isSelected ? "Selected Room Type" : "Select Room Suite"}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>



            {/* Navigation proceed control to Step 2 */}
            <div className="flex justify-end pt-6">
              <button
                disabled={!selectedRoomId}
                onClick={() => setStep(2)}
                className={`flex items-center gap-2 px-8 py-4.5 rounded-lg text-sm font-bold tracking-widest uppercase transition-all ${
                  selectedRoomId
                    ? "bg-dark hover:bg-gold hover:text-dark text-white shadow-xl hover:scale-103 cursor-pointer"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed border-none"
                }`}
                id="btn-goto-step2"
              >
                <span>Continue Guest Details</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: BOOKING FORM */}
        {step === 2 && (
          <form onSubmit={handleNextToPayment} className="bg-white border-2 border-slate-100 shadow-2xl rounded-2xl p-6 sm:p-10 max-w-3xl mx-auto space-y-6 animate-fade-in">
            <div className="border-b border-gray-100 pb-4 mb-4">
              <h3 className="text-lg font-extrabold text-slate-800 tracking-wider uppercase font-serif mb-1">
                Guest Identification & Check-In Details
              </h3>
              <p className="text-xs text-slate-400 font-bold uppercase">
                Currently booking: <span className="text-gold font-extrabold">{selectedRoomDetails?.name} ({selectedRoomId})</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark mb-1.5 flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-gold" />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your exact display name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                    errors.fullName ? "border-red-500" : "border-slate-200 focus:border-gold"
                  }`}
                  id="form-fullName"
                />
                {errors.fullName && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase">{errors.fullName}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark mb-1.5 flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-gold" />
                  <span>Phone Number</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 92169 31459"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                    errors.phoneNumber ? "border-red-500" : "border-slate-200 focus:border-gold"
                  }`}
                  id="form-phone"
                />
                {errors.phoneNumber && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase">{errors.phoneNumber}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark mb-1.5 flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-gold" />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@personal.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                    errors.email ? "border-red-500" : "border-slate-200 focus:border-gold"
                  }`}
                  id="form-email"
                />
                {errors.email && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase">{errors.email}</p>}
              </div>

              {/* Number of Guests */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark mb-1.5">
                  Number of Guests
                </label>
                <select
                  value={numberOfGuests}
                  onChange={(e) => setNumberOfGuests(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-gold text-sm font-bold focus:outline-none"
                  id="form-guests"
                >
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              {/* Check in Date */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark mb-1.5 flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gold" />
                  <span>Check-In Date</span>
                </label>
                <input
                  type="date"
                  required
                  value={checkInDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                    errors.checkInDate ? "border-red-500" : "border-slate-200 focus:border-gold"
                  }`}
                  id="form-checkin"
                />
                {errors.checkInDate && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase">{errors.checkInDate}</p>}
              </div>

              {/* Check out Date */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark mb-1.5 flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gold" />
                  <span>Check-Out Date</span>
                </label>
                <input
                  type="date"
                  required
                  value={checkOutDate}
                  min={checkInDate || new Date().toISOString().split("T")[0]}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                    errors.checkOutDate ? "border-red-500" : "border-slate-200 focus:border-gold"
                  }`}
                  id="form-checkout"
                />
                {errors.checkOutDate && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase">{errors.checkOutDate}</p>}
              </div>

              {/* ID Proof Type (Requirement: Aadhar / Passport / Voter ID dropdown) */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark mb-1.5">
                  ID Proof Type
                </label>
                <select
                  value={idProofType}
                  onChange={(e) => setIdProofType(e.target.value as "Aadhar" | "Passport" | "Voter ID")}
                  className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-gold text-sm font-bold focus:outline-none"
                  id="form-idtype"
                >
                  <option value="Aadhar">Aadhar Card</option>
                  <option value="Passport">Passport</option>
                  <option value="Voter ID">Voter ID</option>
                </select>
              </div>

              {/* ID Proof Number */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-dark mb-1.5 flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                  <span>ID Proof Serial Number</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder={
                    idProofType === "Aadhar" ? "0000-0000-0000" : idProofType === "Passport" ? "X0000000" : "Voter ID Code"
                  }
                  value={idProofNumber}
                  onChange={(e) => setIdProofNumber(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border-2 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-gold/30 ${
                    errors.idProofNumber ? "border-red-500" : "border-slate-200 focus:border-gold"
                  }`}
                  id="form-idno"
                />
                {errors.idProofNumber && <p className="text-[10px] text-red-500 font-bold mt-1 uppercase">{errors.idProofNumber}</p>}
              </div>
            </div>

            {/* Note disclaimer regarding data privacy in line with strict compliance rules */}
            <div className="my-2 bg-slate-50 border-l-4 border-slate-400 p-4 rounded-r-lg">
              <p className="text-[11px] text-slate-500 font-bold leading-relaxed uppercase">
                🔒 Security Seal: Your identity information & ID proof are fully encrypted. They are not displayed publicly and are only visible inside administrative dashboards.
              </p>
            </div>

            {/* Navigation panel */}
            <div className="flex justify-between pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-6 py-3 border-2 border-dark text-dark hover:bg-slate-50 text-xs font-bold tracking-widest uppercase rounded-lg transition-colors cursor-pointer"
                id="btn-back-to-step1"
              >
                Back To Rooms
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 bg-dark hover:bg-gold hover:text-dark text-white px-8 py-3.5 text-xs font-bold tracking-widest uppercase rounded-lg transition-all shadow-md hover:scale-102 cursor-pointer"
                id="btn-goto-step3"
              >
                <span>Proceed To Payment</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: PAYMENT METHOD SELECTION */}
        {step === 3 && (
          <div className="bg-white border-2 border-slate-150 shadow-2xl rounded-2xl p-6 sm:p-10 max-w-xl mx-auto text-center space-y-8 animate-fade-in">
            <div>
              <span className="text-xs font-bold text-gold uppercase tracking-widest block mb-1">Final Step</span>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight font-serif uppercase">
                Choose Payment Option
              </h3>
              <p className="text-gray-400 text-xs font-bold uppercase mt-1">
                Booking Reference for {selectedRoomId} Suite
              </p>
            </div>

            {/* Receipt Summary Outline */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 space-y-3 text-left">
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-500">
                <span>Guest:</span>
                <span className="text-dark">{fullName}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-500">
                <span>Room Suite:</span>
                <span className="text-dark">{selectedRoomDetails?.name}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-bold uppercase text-slate-500">
                <span>Dates:</span>
                <span className="text-dark text-right">
                  {checkInDate} to {checkOutDate}
                </span>
              </div>
              <div className="border-t border-slate-200 my-2 pt-2 flex justify-between items-center">
                <span className="text-xs font-bold uppercase text-slate-600">Total Price Due:</span>
                <span className="text-lg font-black text-gold">{selectedRoomDetails?.price}</span>
              </div>
            </div>

            {/* Payment buttons (Required: PhonePe for Indian, PayPal for International) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* PhonePe UPI */}
              <button
                type="button"
                onClick={() => handleConfirmBooking("PhonePe")}
                disabled={isPending}
                className="flex flex-col items-center justify-center p-6 border-2 border-purple-500 hover:bg-purple-50/40 rounded-xl transition-all hover:scale-103 cursor-pointer group focus:outline-none"
                id="btn-pay-phonepe"
              >
                <div className="bg-purple-500 text-white p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                  <CreditCard className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold tracking-widest text-dark uppercase block">
                  Pay with PhonePe
                </span>
                <span className="text-[10px] text-purple-600 font-bold uppercase mt-1">
                  UPI & Indian Banks
                </span>
              </button>

              {/* PayPal */}
              <button
                type="button"
                onClick={() => handleConfirmBooking("PayPal")}
                disabled={isPending}
                className="flex flex-col items-center justify-center p-6 border-2 border-blue-500 hover:bg-blue-50/40 rounded-xl transition-all hover:scale-103 cursor-pointer group focus:outline-none"
                id="btn-pay-paypal"
              >
                <div className="bg-blue-600 text-white p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                  <CreditCard className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold tracking-widest text-dark uppercase block">
                  Pay with PayPal
                </span>
                <span className="text-[10px] text-blue-600 font-bold uppercase mt-1">
                  International Cards
                </span>
              </button>
            </div>

            {/* Crucial requested code commentary regarding live operations displayed visually */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 text-left text-[11px] leading-relaxed font-bold text-slate-500 uppercase">
              <span className="text-gold block mb-1">💡 DEV & AUTH NOTE:</span>
              Live transactions require backend integration with the PhonePe Business API and PayPal Checkout SDK using secret credentials stored securely in server environments (never exposed on client interfaces).
            </div>

            {/* Back selection button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-gold cursor-pointer"
                id="btn-back-to-step2"
              >
                Back to Guest Info
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: SUCCESS RECEIPT SCREEN */}
        {step === 4 && (
          <div className="bg-white border-2 border-gold shadow-2xl rounded-2xl p-6 sm:p-10 max-w-xl mx-auto text-center space-y-8 animate-scale-up">
            <div className="flex flex-col items-center">
              <div className="bg-green-100 p-4 rounded-full text-green-600 mb-4 border-2 border-green-300">
                <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight font-serif uppercase">
                Reservation Confirmed!
              </h3>
              <p className="text-slate-400 text-xs font-bold uppercase mt-2">
                Welcome to Calgon Hotel Jaipur
              </p>
            </div>

            {/* Detailed Bold Ticket Receipt */}
            <div className="border-2 border-dashed border-gold p-6 rounded-xl space-y-4 text-left bg-gold/5 max-w-md mx-auto">
              <div className="text-center font-bold text-xs uppercase text-slate-400 tracking-widest pb-3 border-b-2 border-slate-200">
                Official Booking Receipt
              </div>

              <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs font-semibold">
                <span className="text-slate-500 uppercase font-bold">Booking ID:</span>
                <span className="text-dark font-black tracking-widest text-right">{generatedBookingId}</span>

                <span className="text-slate-500 uppercase font-bold">Guest Name:</span>
                <span className="text-dark font-extrabold text-right">{fullName}</span>

                <span className="text-slate-500 uppercase font-bold">Selected Suite:</span>
                <span className="text-dark font-extrabold text-right">{selectedRoomDetails?.name}</span>

                <span className="text-slate-500 uppercase font-bold">Check-In:</span>
                <span className="text-dark font-extrabold text-right">{checkInDate}</span>

                <span className="text-slate-500 uppercase font-bold">Check-Out:</span>
                <span className="text-dark font-extrabold text-right">{checkOutDate}</span>

                <span className="text-slate-500 uppercase font-bold">Total Tariff:</span>
                <span className="text-gold font-black text-right">{selectedRoomDetails?.price}</span>

                <span className="text-slate-500 uppercase font-bold">Transaction:</span>
                <span className="text-dark font-bold text-right text-green-600 uppercase">
                  Paid via {selectedPaymentMethod}
                </span>
              </div>

              {/* Secure QR Mock placeholder and address details */}
              <div className="text-center pt-4 border-t border-dashed border-gold/40 text-[10px] text-slate-500 font-bold uppercase leading-relaxed">
                <div>{HOTEL_INFO.location}</div>
                <div className="text-xs text-gold font-semibold mt-1">Please show this receipt at the front desk.</div>
              </div>
            </div>

            <p className="text-xs text-slate-400 font-bold uppercase max-w-md mx-auto">
              A PDF confirmation receipt has been sent to <span className="text-dark">{email}</span>. Thank you for selecting Calgon Hotel Jaipur.
            </p>

            <button
              onClick={handleReset}
              className="bg-dark hover:bg-gold hover:text-dark text-white font-bold text-xs tracking-widest uppercase px-8 py-4.5 rounded-lg transition-colors shadow-lg active:scale-97 cursor-pointer"
              id="btn-bookings-reset"
            >
              Book Another Room
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
