
import { useAuth } from "../context/AuthContext";
import { CalendarDays, Clock, Trophy } from "lucide-react";

export default function Home() {
    const { user } = useAuth();

    return (
        <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">

            {/* Welcome */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-700 to-green-900 px-7 py-12 text-white shadow-xl shadow-emerald-900/10 sm:px-12">

                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                <div className="relative z-10 max-w-2xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider">
                        <Trophy size={15} />
                        Customer Portal
                    </span>

                    <h2 className="mt-6 text-3xl font-black leading-tight sm:text-5xl">
                        Welcome back, {user?.fullName || user?.username || "Player"}!
                    </h2>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-emerald-50 sm:text-base">
                        Your next pickleball experience starts here.
                        Get ready to play, reserve your court, and enjoy the game.
                    </p>
                </div>

            </section>

            {/* Quick Overview */}
            <section className="mt-10">
                <div className="mb-6">
                    <h3 className="text-2xl font-black text-slate-900">
                        Your PickleBook
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage your pickleball activities in one place.
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">

                    <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <CalendarDays size={25} />
                        </div>

                        <h4 className="mt-5 text-lg font-bold text-slate-900">
                            Court Reservations
                        </h4>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Your court booking and reservation management
                            will be available here.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <Clock size={25} />
                        </div>

                        <h4 className="mt-5 text-lg font-bold text-slate-900">
                            Booking Schedule
                        </h4>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Check your upcoming playing schedules and
                            reservation details.
                        </p>
                    </div>

                </div>
            </section>

        </div>
    );
}
