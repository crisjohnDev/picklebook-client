
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
    ArrowLeft,
    ArrowRight,
    Building2,
    CalendarDays,
    CheckCircle2,
    Clock,
    MapPin,
    Sun,
    Trophy,
    AlertCircle,
    RefreshCw,
    ShieldCheck
} from "lucide-react";

import api from "../../services/api";

const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-PH", {
        style: "currency",
        currency: "PHP",
        maximumFractionDigits: 2
    }).format(Number(amount || 0));
};

const formatTime = (time) => {
    if (!time) return "--";

    const [hours, minutes] = time.split(":").map(Number);

    const suffix = hours >= 12 ? "PM" : "AM";
    const displayHours = hours % 12 || 12;

    return `${displayHours}:${String(minutes).padStart(2, "0")} ${suffix}`;
};

export default function CourtDetails() {
    const { id } = useParams();

    const [court, setCourt] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchCourt = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get(`/courts/${id}`);

                if (isMounted) {
                    setCourt(response.data.court);
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to retrieve court information."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        if (id) {
            fetchCourt();
        }

        return () => {
            isMounted = false;
        };
    }, [id]);

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                    <RefreshCw
                        size={32}
                        className="mx-auto animate-spin text-emerald-700"
                    />

                    <p className="mt-4 text-sm font-medium text-slate-500">
                        Loading court details...
                    </p>
                </div>
            </div>
        );
    }

    if (error || !court) {
        return (
            <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 text-center">
                <div className="rounded-2xl bg-red-50 p-4 text-red-600">
                    <AlertCircle size={35} />
                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-800">
                    Court Not Available
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                    {error || "The requested court could not be found."}
                </p>

                <Link
                    to="/customer/courts"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
                >
                    <ArrowLeft size={17} />
                    Back to Courts
                </Link>
            </div>
        );
    }

    const isIndoor = court.courtType?.toLowerCase() === "indoor";
    const isActive = court.isActive !== false;

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                {/* Back Navigation */}
                <Link
                    to="/customer/courts"
                    className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-emerald-700"
                >
                    <ArrowLeft size={17} />
                    Back to Browse Courts
                </Link>

                {/* Court Banner */}
                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-600 px-6 py-12 text-white sm:px-10">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute inset-6 rounded-2xl border-2 border-white" />
                        <div className="absolute bottom-0 left-1/2 top-0 w-px bg-white" />
                        <div className="absolute left-0 right-0 top-1/2 h-px bg-white" />
                    </div>

                    <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
                        <div>
                            <div className="mb-4 flex flex-wrap items-center gap-2">
                                <span className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                                    Court {court.courtNumber}
                                </span>

                                <span className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold capitalize text-emerald-800">
                                    {isIndoor ? (
                                        <Building2 size={14} />
                                    ) : (
                                        <Sun size={14} />
                                    )}

                                    {court.courtType || "Not specified"}
                                </span>

                                <span className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
                                    isActive
                                        ? "bg-emerald-400/20 text-white"
                                        : "bg-red-500/20 text-white"
                                }`}>
                                    {isActive ? (
                                        <CheckCircle2 size={14} />
                                    ) : (
                                        <AlertCircle size={14} />
                                    )}

                                    {isActive ? "Available for booking" : "Unavailable"}
                                </span>
                            </div>

                            <h1 className="text-3xl font-extrabold sm:text-5xl">
                                {court.name}
                            </h1>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-emerald-50 sm:text-base">
                                {court.description ||
                                    "Enjoy your next pickleball game at this court."}
                            </p>
                        </div>

                        <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl bg-white/10 text-white backdrop-blur-sm">
                            <Trophy size={58} />
                        </div>
                    </div>
                </section>

                {/* Main Content */}
                <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">

                    {/* Court Information */}
                    <div className="space-y-6 lg:col-span-2">

                        <section className="rounded-2xl border border-slate-200 bg-white p-6">
                            <h2 className="text-xl font-extrabold text-slate-800">
                                Court Information
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Important information about this court.
                            </p>

                            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <div className="flex items-start gap-4">
                                    <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                                        <Trophy size={21} />
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Court Number
                                        </p>

                                        <p className="mt-1 font-bold text-slate-800">
                                            {court.courtNumber || "--"}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                                        {isIndoor ? (
                                            <Building2 size={21} />
                                        ) : (
                                            <Sun size={21} />
                                        )}
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Court Type
                                        </p>

                                        <p className="mt-1 font-bold capitalize text-slate-800">
                                            {court.courtType || "Not specified"}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
                                        <MapPin size={21} />
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Playing Surface
                                        </p>

                                        <p className="mt-1 font-bold capitalize text-slate-800">
                                            {court.surfaceType || "Not specified"}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="rounded-xl bg-purple-50 p-3 text-purple-700">
                                        <Clock size={21} />
                                    </div>

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Slot Duration
                                        </p>

                                        <p className="mt-1 font-bold text-slate-800">
                                            {court.slotDurationMinutes || 60} minutes
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Operating Hours */}
                        <section className="rounded-2xl border border-slate-200 bg-white p-6">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                                    <Clock size={22} />
                                </div>

                                <div>
                                    <h2 className="font-extrabold text-slate-800">
                                        Operating Hours
                                    </h2>

                                    <p className="text-sm text-slate-500">
                                        Court operating schedule
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 flex items-center justify-between rounded-xl bg-slate-50 p-4">
                                <div>
                                    <p className="text-xs text-slate-500">
                                        Opening Time
                                    </p>

                                    <p className="mt-1 font-bold text-slate-800">
                                        {formatTime(court.openingTime)}
                                    </p>
                                </div>

                                <ArrowRight className="text-emerald-600" />

                                <div className="text-right">
                                    <p className="text-xs text-slate-500">
                                        Closing Time
                                    </p>

                                    <p className="mt-1 font-bold text-slate-800">
                                        {formatTime(court.closingTime)}
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Booking Summary */}
                    <aside>
                        <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h2 className="text-lg font-extrabold text-slate-800">
                                Booking Information
                            </h2>

                            <div className="mt-6">
                                <p className="text-sm text-slate-500">
                                    Hourly Rate
                                </p>

                                <p className="mt-1 text-3xl font-extrabold text-emerald-700">
                                    {formatCurrency(court.hourlyRate)}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                    Per hour
                                </p>
                            </div>

                            <div className="my-6 border-t border-slate-100" />

                            <div className="space-y-4">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500">
                                        Court Type
                                    </span>

                                    <span className="font-semibold capitalize text-slate-800">
                                        {court.courtType || "--"}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500">
                                        Slot Duration
                                    </span>

                                    <span className="font-semibold text-slate-800">
                                        {court.slotDurationMinutes || 60} minutes
                                    </span>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-slate-500">
                                        Availability
                                    </span>

                                    <span className={`font-semibold ${
                                        isActive
                                            ? "text-emerald-700"
                                            : "text-red-600"
                                    }`}>
                                        {isActive ? "Active" : "Inactive"}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-7 rounded-xl bg-emerald-50 p-4">
                                <div className="flex items-start gap-3">
                                    <CalendarDays
                                        size={20}
                                        className="mt-0.5 shrink-0 text-emerald-700"
                                    />

                                    <p className="text-xs leading-5 text-emerald-800">
                                        Choose your preferred date, available
                                        time slot, and booking duration during
                                        the reservation process.
                                    </p>
                                </div>
                            </div>

                            {isActive ? (
                                <Link
                                    to={`/customer/courts/${court._id}/book`}
                                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-800"
                                >
                                    <ShieldCheck size={18} />
                                    Book This Court
                                    <ArrowRight size={18} />
                                </Link>
                            ) : (
                                <button
                                    type="button"
                                    disabled
                                    className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-300 px-5 py-3.5 text-sm font-bold text-slate-500"
                                >
                                    <AlertCircle size={18} />
                                    Court Unavailable
                                </button>
                            )}

                            <Link
                                to="/customer/courts"
                                className="mt-3 flex w-full items-center justify-center rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                            >
                                Browse Other Courts
                            </Link>

                            <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-400">
                                <ShieldCheck size={15} className="mt-0.5 shrink-0" />

                                <p>
                                    Reservations are subject to the facility's
                                    booking, cancellation, and payment policies.
                                </p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
