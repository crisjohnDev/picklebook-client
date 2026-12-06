
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
    ArrowLeft,
    CalendarDays,
    Clock,
    MapPin,
    CheckCircle2,
    AlertCircle,
    LoaderCircle,
    ShieldCheck,
    Wallet
} from "lucide-react";

import customerBookingService from "../../services/customerBookingService";

const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const addMinutes = (time, minutes) => {
    const [hours, mins] = time.split(":").map(Number);
    const total = hours * 60 + mins + minutes;

    const resultHours = Math.floor(total / 60);
    const resultMinutes = total % 60;

    return `${String(resultHours).padStart(2, "0")}:${String(
        resultMinutes
    ).padStart(2, "0")}`;
};

const timeToMinutes = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
};

const formatTime = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    const suffix = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;

    return `${displayHours}:${String(minutes).padStart(2, "0")} ${suffix}`;
};

const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP"
    }).format(Number(amount || 0));
};

export default function BookCourt() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [selectedDate, setSelectedDate] = useState(
        formatDate(new Date())
    );

    const [availability, setAvailability] = useState(null);
    const [selectedStartTime, setSelectedStartTime] = useState("");
    const [duration, setDuration] = useState(60);

    const [loading, setLoading] = useState(true);
    const [booking, setBooking] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(null);

    const loadAvailability = useCallback(async () => {
        if (!id || !selectedDate) return;

        setLoading(true);
        setError("");
        setSelectedStartTime("");
        setAvailability(null);

        try {
            const response =
                await customerBookingService.getAvailability(
                    id,
                    selectedDate
                );

            setAvailability(response);

            const rules = response.bookingRules;

            if (rules) {
                const minimum = rules.minDurationMinutes || 60;
                setDuration(minimum);
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load court availability."
            );
        } finally {
            setLoading(false);
        }
    }, [id, selectedDate]);

    useEffect(() => {
        loadAvailability();
    }, [loadAvailability]);

    const court = availability?.court;
    const slots = availability?.slots || [];
    const rules = availability?.bookingRules;

    const slotDuration = court?.slotDurationMinutes || 60;

    const durationOptions = useMemo(() => {
        if (!rules || !slotDuration) return [];

        const options = [];

        for (
            let value = rules.minDurationMinutes;
            value <= rules.maxDurationMinutes;
            value += slotDuration
        ) {
            options.push(value);
        }

        return options;
    }, [rules, slotDuration]);

    const selectedSlotIndex = slots.findIndex(
        (slot) => slot.startTime === selectedStartTime
    );

    const selectedSlots = useMemo(() => {
        if (selectedSlotIndex < 0 || !duration) return [];

        const numberOfSlots = duration / slotDuration;

        if (!Number.isInteger(numberOfSlots)) return [];

        return slots.slice(
            selectedSlotIndex,
            selectedSlotIndex + numberOfSlots
        );
    }, [slots, selectedSlotIndex, duration, slotDuration]);

    const selectionIsAvailable =
        selectedSlots.length > 0 &&
        selectedSlots.length === duration / slotDuration &&
        selectedSlots.every(
            (slot) => slot.status === "Available"
        );

    const endTime = selectionIsAvailable
        ? selectedSlots[selectedSlots.length - 1].endTime
        : "";

    const estimatedAmount = useMemo(() => {
        if (!selectionIsAvailable || !court || !availability?.pricing) {
            return 0;
        }

        const peakHours = availability.pricing.peakHours || [];
        const baseRate = Number(court.hourlyRate);

        const start = timeToMinutes(selectedStartTime);
        const end = timeToMinutes(endTime);

        let total = 0;

        for (let minute = start; minute < end; minute++) {
            const peak = peakHours.find((item) => {
                return (
                    minute >= timeToMinutes(item.startTime) &&
                    minute < timeToMinutes(item.endTime)
                );
            });

            const rate = peak
                ? Number(peak.hourlyRate)
                : baseRate;

            total += rate / 60;
        }

        return Number(total.toFixed(2));
    }, [
        selectionIsAvailable,
        court,
        availability,
        selectedStartTime,
        endTime
    ]);

    const handleDateChange = (event) => {
        setSelectedDate(event.target.value);
        setSuccess(null);
    };

    const handleDurationChange = (event) => {
        setDuration(Number(event.target.value));
        setSelectedStartTime("");
    };

    const handleBooking = async () => {
        if (!selectionIsAvailable || !court) {
            setError("Please select an available time slot.");
            return;
        }

        const confirmed = window.confirm(
            `Confirm your booking?\n\n` +
            `Court: ${court.name}\n` +
            `Date: ${selectedDate}\n` +
            `Time: ${formatTime(selectedStartTime)} - ${formatTime(endTime)}\n` +
            `Duration: ${duration / 60} hour(s)\n` +
            `Total: ${formatCurrency(estimatedAmount)}`
        );

        if (!confirmed) return;

        setBooking(true);
        setError("");

        try {
            const response =
                await customerBookingService.createReservation({
                    courtId: id,
                    reservationDate: selectedDate,
                    startTime: selectedStartTime,
                    endTime,
                    notes: ""
                });

            setSuccess(response.reservation);

            // Refresh the actual availability after successful booking.
            await loadAvailability();

            setSuccess(response.reservation);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to complete your reservation."
            );

            // Refresh availability in case another customer booked
            // the selected time while this customer was checking out.
            await loadAvailability();

        } finally {
            setBooking(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-slate-50 px-4 py-12">
                <div className="max-w-2xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
                        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
                            <CheckCircle2
                                size={34}
                                className="text-emerald-600"
                            />
                        </div>

                        <h1 className="mt-5 text-2xl font-bold text-slate-900">
                            Booking Successful!
                        </h1>

                        <p className="mt-2 text-slate-500">
                            Your court reservation has been created.
                        </p>

                        <div className="mt-8 rounded-xl bg-slate-50 p-5 text-left space-y-3">
                            <div className="flex justify-between gap-4">
                                <span className="text-slate-500">
                                    Court
                                </span>
                                <span className="font-semibold text-slate-900">
                                    {success.court?.name || court?.name}
                                </span>
                            </div>

                            <div className="flex justify-between gap-4">
                                <span className="text-slate-500">
                                    Date
                                </span>
                                <span className="font-semibold text-slate-900">
                                    {selectedDate}
                                </span>
                            </div>

                            <div className="flex justify-between gap-4">
                                <span className="text-slate-500">
                                    Time
                                </span>
                                <span className="font-semibold text-slate-900">
                                    {formatTime(success.startTime)} -{" "}
                                    {formatTime(success.endTime)}
                                </span>
                            </div>

                            <div className="flex justify-between gap-4">
                                <span className="text-slate-500">
                                    Status
                                </span>
                                <span className="font-semibold text-amber-600">
                                    {success.status}
                                </span>
                            </div>

                            <div className="border-t border-slate-200 pt-3 flex justify-between gap-4">
                                <span className="font-semibold text-slate-700">
                                    Total Amount
                                </span>
                                <span className="text-lg font-bold text-emerald-700">
                                    {formatCurrency(success.totalAmount)}
                                </span>
                            </div>
                        </div>

                        <div className="mt-7 flex flex-col sm:flex-row gap-3">
                            <button
                                onClick={() =>
                                    navigate("/customer/dashboard")
                                }
                                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition"
                            >
                                Back to Dashboard
                            </button>

                            <button
                                onClick={() => {
                                    setSuccess(null);
                                    setSelectedStartTime("");
                                    loadAvailability();
                                }}
                                className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold py-3 rounded-xl transition"
                            >
                                Book Another Slot
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">

                <Link
                    to={`/customer/courts/${id}`}
                    className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-700 font-medium mb-6"
                >
                    <ArrowLeft size={18} />
                    Back to Court Details
                </Link>

                <div className="mb-8">
                    <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
                        PickleBook Reservations
                    </p>

                    <h1 className="text-3xl font-bold text-slate-900 mt-2">
                        Book Your Court
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Choose your preferred date, time, and booking duration.
                    </p>
                </div>

                {error && (
                    <div className="mb-6 flex items-start gap-3 rounded-xl bg-red-50 border border-red-100 p-4 text-red-700">
                        <AlertCircle size={20} className="mt-0.5 shrink-0" />
                        <p className="text-sm">{error}</p>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    <div className="lg:col-span-2 space-y-6">

                        {/* COURT INFORMATION */}

                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <h2 className="font-bold text-lg text-slate-900">
                                Selected Court
                            </h2>

                            {loading ? (
                                <div className="mt-5 flex items-center gap-2 text-slate-500">
                                    <LoaderCircle className="animate-spin" size={18} />
                                    Loading court information...
                                </div>
                            ) : court ? (
                                <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900">
                                            {court.name}
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-500">
                                            Court {court.courtNumber}
                                        </p>

                                        <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                                            <Clock size={16} />
                                            {formatTime(court.openingTime)} -{" "}
                                            {formatTime(court.closingTime)}
                                        </p>
                                    </div>

                                    <div className="sm:text-right">
                                        <p className="text-sm text-slate-500">
                                            Base Hourly Rate
                                        </p>
                                        <p className="text-2xl font-bold text-emerald-700">
                                            {formatCurrency(court.hourlyRate)}
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <p className="mt-4 text-slate-500">
                                    Court information is unavailable.
                                </p>
                            )}
                        </div>

                        {/* DATE AND DURATION */}

                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <h2 className="font-bold text-lg text-slate-900">
                                Booking Preferences
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        <CalendarDays
                                            size={16}
                                            className="inline mr-2"
                                        />
                                        Booking Date
                                    </label>

                                    <input
                                        type="date"
                                        value={selectedDate}
                                        min={formatDate(new Date())}
                                        onChange={handleDateChange}
                                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        <Clock
                                            size={16}
                                            className="inline mr-2"
                                        />
                                        Booking Duration
                                    </label>

                                    <select
                                        value={duration}
                                        onChange={handleDurationChange}
                                        disabled={!durationOptions.length}
                                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                                    >
                                        {durationOptions.map((minutes) => (
                                            <option
                                                key={minutes}
                                                value={minutes}
                                            >
                                                {minutes / 60}{" "}
                                                {minutes === 60 ? "Hour" : "Hours"}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {rules && (
                                <p className="mt-4 text-xs text-slate-500">
                                    Minimum booking: {rules.minDurationMinutes} minutes.
                                    Maximum booking: {rules.maxDurationMinutes} minutes.
                                </p>
                            )}
                        </div>

                        {/* AVAILABLE SLOTS */}

                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                <div>
                                    <h2 className="font-bold text-lg text-slate-900">
                                        Available Time Slots
                                    </h2>
                                    <p className="text-sm text-slate-500 mt-1">
                                        Select your preferred starting time.
                                    </p>
                                </div>

                                {availability && (
                                    <span className="text-sm font-semibold text-emerald-700">
                                        {availability.availableSlots || 0} available
                                    </span>
                                )}
                            </div>

                            {loading ? (
                                <div className="py-12 flex justify-center text-slate-500">
                                    <LoaderCircle className="animate-spin mr-2" />
                                    Checking availability...
                                </div>
                            ) : !availability?.isOpen ? (
                                <div className="mt-6 rounded-xl bg-amber-50 p-5 text-amber-700">
                                    <AlertCircle size={22} className="mb-2" />
                                    {availability?.message || "The facility is closed on this date."}
                                </div>
                            ) : slots.length === 0 ? (
                                <div className="mt-6 text-center py-10 text-slate-500">
                                    No time slots are available for this date.
                                </div>
                            ) : (
                                <>
                                    <div className="flex flex-wrap gap-4 mt-5 mb-5 text-xs text-slate-500">
                                        <span className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded bg-emerald-500" />
                                            Available
                                        </span>

                                        <span className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded bg-red-400" />
                                            Reserved
                                        </span>

                                        <span className="flex items-center gap-2">
                                            <span className="w-3 h-3 rounded bg-slate-300" />
                                            Past
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                        {slots.map((slot) => {
                                            const selected =
                                                selectedStartTime === slot.startTime;

                                            const disabled =
                                                slot.status !== "Available";

                                            return (
                                                <button
                                                    key={slot.startTime}
                                                    type="button"
                                                    disabled={disabled}
                                                    onClick={() => {
                                                        setSelectedStartTime(
                                                            slot.startTime
                                                        );
                                                        setError("");
                                                    }}
                                                    className={`rounded-xl border p-4 text-left transition ${
                                                        selected
                                                            ? "border-emerald-600 bg-emerald-50 ring-2 ring-emerald-200"
                                                            : disabled
                                                                ? "border-slate-100 bg-slate-100 text-slate-400 cursor-not-allowed"
                                                                : "border-slate-200 hover:border-emerald-400 hover:bg-emerald-50"
                                                    }`}
                                                >
                                                    <span className="block font-bold text-sm">
                                                        {formatTime(slot.startTime)}
                                                    </span>

                                                    <span className="block text-xs mt-1">
                                                        {formatTime(slot.endTime)}
                                                    </span>

                                                    <span className={`block text-xs mt-2 font-semibold ${
                                                        disabled
                                                            ? "text-slate-400"
                                                            : selected
                                                                ? "text-emerald-700"
                                                                : "text-emerald-600"
                                                    }`}>
                                                        {slot.status}
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* BOOKING SUMMARY */}

                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-sm p-6 lg:sticky lg:top-6">
                            <h2 className="text-lg font-bold text-slate-900">
                                Booking Summary
                            </h2>

                            <div className="mt-6 space-y-4">
                                <div className="flex items-start gap-3">
                                    <MapPin className="text-emerald-600 mt-0.5" size={19} />
                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Court
                                        </p>
                                        <p className="font-semibold text-slate-900">
                                            {court?.name || "Not selected"}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <CalendarDays className="text-emerald-600 mt-0.5" size={19} />
                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Date
                                        </p>
                                        <p className="font-semibold text-slate-900">
                                            {selectedDate}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Clock className="text-emerald-600 mt-0.5" size={19} />
                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Selected Time
                                        </p>
                                        <p className="font-semibold text-slate-900">
                                            {selectionIsAvailable
                                                ? `${formatTime(selectedStartTime)} - ${formatTime(endTime)}`
                                                : "Not selected"}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Wallet className="text-emerald-600 mt-0.5" size={19} />
                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Duration
                                        </p>
                                        <p className="font-semibold text-slate-900">
                                            {duration / 60} hour(s)
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-slate-200 mt-6 pt-5">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-500">
                                        Estimated Total
                                    </span>

                                    <span className="text-2xl font-bold text-emerald-700">
                                        {formatCurrency(estimatedAmount)}
                                    </span>
                                </div>

                                <p className="text-xs text-slate-400 mt-2">
                                    Final amount is calculated and verified by the server.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleBooking}
                                disabled={
                                    !selectionIsAvailable ||
                                    booking ||
                                    loading
                                }
                                className="w-full mt-6 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition"
                            >
                                {booking ? (
                                    <>
                                        <LoaderCircle
                                            size={18}
                                            className="animate-spin"
                                        />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <ShieldCheck size={18} />
                                        Confirm Reservation
                                    </>
                                )}
                            </button>

                            <p className="text-xs text-center text-slate-400 mt-4">
                                Your reservation will be subject to the facility's booking and payment policies.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
