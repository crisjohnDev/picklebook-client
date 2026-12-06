
import { Link } from "react-router-dom";

import {
    CalendarDays,
    Clock,
    MapPin,
    Search,
    Trophy,
    ArrowRight,
    ClipboardList,
    UserRound
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

export default function CustomerDashboard() {
    const { user } = useAuth();

    const quickActions = [
        {
            title: "Browse Courts",
            description: "Find available pickleball courts.",
            icon: Search,
            link: "/customer/courts",
        },
        {
            title: "My Reservations",
            description: "View and manage your bookings.",
            icon: CalendarDays,
            link: "/customer/my-reservations",
        },
        {
            title: "Payment History",
            description: "Check your previous payments.",
            icon: ClipboardList,
            link: "/customer/payment-history",
        },
        {
            title: "My Account",
            description: "Manage your personal information.",
            icon: UserRound,
            link: "/customer/my-account",
        },
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                {/* Welcome Section */}
                <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-800 to-emerald-600 px-6 py-10 text-white sm:px-10">
                    <div className="relative z-10 max-w-2xl">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-100">
                            Customer Dashboard
                        </p>

                        <h1 className="text-3xl font-extrabold sm:text-4xl">
                            Welcome back,{" "}
                            {user?.fullName || user?.username || "Player"}!
                        </h1>

                        <p className="mt-3 max-w-lg text-sm leading-6 text-emerald-50 sm:text-base">
                            Ready for your next game? Find a court,
                            reserve your preferred schedule, and enjoy playing.
                        </p>

                        <Link
                            to="/customer/courts"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
                        >
                            Browse Courts
                            <ArrowRight size={17} />
                        </Link>
                    </div>

                    <Trophy
                        size={180}
                        className="absolute -bottom-10 -right-5 text-white/10"
                    />
                </section>

                {/* Quick Information */}
                <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

                    {/* Reservations */}
                    <Link
                        to="/customer/my-reservations"
                        className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-md"
                    >
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                                <CalendarDays size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    My Reservations
                                </p>

                                <p className="font-bold text-slate-800">
                                    View bookings
                                </p>
                            </div>
                        </div>
                    </Link>

                    {/* Booking Schedule */}
                    <Link
                        to="/customer/my-reservations"
                        className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-md"
                    >
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
                                <Clock size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Booking Schedule
                                </p>

                                <p className="font-bold text-slate-800">
                                    Check your schedule
                                </p>
                            </div>
                        </div>
                    </Link>

                    {/* Courts */}
                    <Link
                        to="/customer/courts"
                        className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-md"
                    >
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-amber-50 p-3 text-amber-700">
                                <MapPin size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-slate-500">
                                    Court Locations
                                </p>

                                <p className="font-bold text-slate-800">
                                    Explore courts
                                </p>
                            </div>
                        </div>
                    </Link>
                </section>

                {/* Quick Actions */}
                <section className="mt-10">
                    <div className="mb-5">
                        <h2 className="text-xl font-extrabold text-slate-800">
                            Quick Access
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Everything you need for your pickleball bookings.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {quickActions.map((action) => {
                            const Icon = action.icon;

                            return (
                                <Link
                                    key={action.title}
                                    to={action.link}
                                    className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg"
                                >
                                    <div className="mb-5 inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700 transition group-hover:bg-emerald-100">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="font-bold text-slate-800">
                                        {action.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-slate-500">
                                        {action.description}
                                    </p>

                                    <div className="mt-5 flex items-center gap-2 text-sm font-bold text-emerald-700">
                                        Open
                                        <ArrowRight size={16} />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>

            </div>
        </div>
    );
}
