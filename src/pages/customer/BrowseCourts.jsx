
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
    Search,
    MapPin,
    Clock,
    ArrowRight,
    Trophy,
    Building2,
    Sun,
    RefreshCw,
    SlidersHorizontal
} from "lucide-react";

import api from "../../services/api";

export default function BrowseCourts() {
    const [courts, setCourts] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedType, setSelectedType] = useState("all");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchCourts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/courts", {
                params: {
                    status: "active"
                }
            });

            setCourts(response.data.courts || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load courts. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourts();
    }, []);

    const filteredCourts = useMemo(() => {
        return courts.filter((court) => {
            const searchValue = search.toLowerCase().trim();

            const matchesSearch =
                court.name?.toLowerCase().includes(searchValue) ||
                court.courtNumber?.toLowerCase().includes(searchValue) ||
                court.surfaceType?.toLowerCase().includes(searchValue);

            const matchesType =
                selectedType === "all" ||
                court.courtType === selectedType;

            return matchesSearch && matchesType;
        });
    }, [courts, search, selectedType]);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-PH", {
            style: "currency",
            currency: "PHP",
            maximumFractionDigits: 2
        }).format(amount || 0);
    };

    const formatTime = (time) => {
        if (!time) return "--";

        const [hours, minutes] = time.split(":");
        const date = new Date();

        date.setHours(Number(hours), Number(minutes), 0, 0);

        return date.toLocaleTimeString("en-PH", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true
        });
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                {/* Page Heading */}
                <div className="mb-8">
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-700">
                        <Trophy size={17} />
                        PICKLEBOOK COURTS
                    </div>

                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        Find Your Perfect Court
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                        Explore our available pickleball courts and find
                        the perfect place for your next game.
                    </p>
                </div>

                {/* Search and Filters */}
                <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex flex-col gap-4 lg:flex-row">

                        <div className="relative flex-1">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search court name, number, or surface..."
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                            />
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                            <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                                <SlidersHorizontal size={17} />
                                Filter:
                            </div>

                            <select
                                value={selectedType}
                                onChange={(e) => setSelectedType(e.target.value)}
                                className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                            >
                                <option value="all">All Court Types</option>
                                <option value="indoor">Indoor</option>
                                <option value="outdoor">Outdoor</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Results Heading */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Available Courts
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {loading
                                ? "Loading courts..."
                                : `${filteredCourts.length} court${filteredCourts.length !== 1 ? "s" : ""} found`}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={fetchCourts}
                        disabled={loading}
                        className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((item) => (
                            <div
                                key={item}
                                className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white"
                            >
                                <div className="h-44 bg-slate-200" />
                                <div className="space-y-3 p-5">
                                    <div className="h-5 w-2/3 rounded bg-slate-200" />
                                    <div className="h-4 w-1/2 rounded bg-slate-200" />
                                    <div className="h-10 rounded bg-slate-200" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                        <p className="font-semibold text-red-700">
                            {error}
                        </p>

                        <button
                            onClick={fetchCourts}
                            className="mt-4 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* Court Cards */}
                {!loading && !error && filteredCourts.length > 0 && (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredCourts.map((court) => {
                            const isIndoor = court.courtType === "indoor";

                            return (
                                <article
                                    key={court._id}
                                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl"
                                >
                                    {/* Court Visual */}
                                    <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-800 to-emerald-600">
                                        <div className="absolute inset-0 opacity-10">
                                            <div className="absolute inset-5 rounded-xl border-2 border-white" />
                                            <div className="absolute bottom-0 left-1/2 top-0 w-px bg-white" />
                                            <div className="absolute left-0 right-0 top-1/2 h-px bg-white" />
                                        </div>

                                        <Trophy
                                            size={64}
                                            className="relative text-white/90 transition duration-300 group-hover:scale-110"
                                        />

                                        <div className="absolute left-4 top-4 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                                            {court.courtNumber}
                                        </div>

                                        <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-emerald-800">
                                            {isIndoor ? (
                                                <Building2 size={14} />
                                            ) : (
                                                <Sun size={14} />
                                            )}
                                            {court.courtType}
                                        </div>

                                        <div className="absolute bottom-4 left-4 text-sm font-semibold text-white">
                                            {court.name}
                                        </div>
                                    </div>

                                    {/* Court Information */}
                                    <div className="p-5">
                                        <div className="mb-4">
                                            <h3 className="text-lg font-extrabold text-slate-900">
                                                {court.name}
                                            </h3>

                                            <p className="mt-1 text-sm text-slate-500">
                                                Court {court.courtNumber}
                                            </p>
                                        </div>

                                        <p className="mb-5 min-h-10 text-sm leading-5 text-slate-500">
                                            {court.description ||
                                                "Enjoy your next pickleball game at this court."}
                                        </p>

                                        <div className="space-y-3 border-t border-slate-100 pt-4">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="flex items-center gap-2 text-slate-500">
                                                    <MapPin size={16} />
                                                    Surface
                                                </span>

                                                <span className="font-semibold capitalize text-slate-800">
                                                    {court.surfaceType || "Not specified"}
                                                </span>
                                            </div>

                                            <div className="flex items-center justify-between text-sm">
                                                <span className="flex items-center gap-2 text-slate-500">
                                                    <Clock size={16} />
                                                    Operating Hours
                                                </span>

                                                <span className="font-semibold text-slate-800">
                                                    {formatTime(court.openingTime)}
                                                    {" - "}
                                                    {formatTime(court.closingTime)}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
                                            <div>
                                                <p className="text-xs font-medium text-slate-500">
                                                    Hourly Rate
                                                </p>

                                                <p className="mt-1 text-xl font-extrabold text-emerald-700">
                                                    {formatCurrency(court.hourlyRate)}
                                                </p>
                                            </div>

                                            <Link
                                                to={`/customer/courts/${court._id}`}
                                                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-800"
                                            >
                                                View Details
                                                <ArrowRight size={16} />
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && filteredCourts.length === 0 && (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                            <Trophy size={30} />
                        </div>

                        <h3 className="text-xl font-bold text-slate-800">
                            No Courts Found
                        </h3>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                            {search || selectedType !== "all"
                                ? "Try changing your search or court type filter."
                                : "There are currently no active courts available. Please check again later."}
                        </p>

                        {(search || selectedType !== "all") && (
                            <button
                                onClick={() => {
                                    setSearch("");
                                    setSelectedType("all");
                                }}
                                className="mt-5 font-bold text-emerald-700 hover:underline"
                            >
                                Clear Filters
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
