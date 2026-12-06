
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    UserRound,
    User,
    Phone,
    LockKeyhole,
    Eye,
    EyeOff,
    Trophy,
    ArrowRight,
    ShieldCheck,
    Sparkles,
    UserPlus
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

export default function Register() {
    const navigate = useNavigate();
    const { register } = useAuth();

    // FORM STATE
    const [formData, setFormData] = useState({
        fullName: "",
        username: "",
        phone: "",
        password: ""
    });

    // UI STATES
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        if (error) {
            setError("");
        }
    };

    // HANDLE REGISTRATION
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await register({
                fullName: formData.fullName.trim(),
                username: formData.username.trim(),
                phone: formData.phone.trim(),
                password: formData.password
            });

            navigate("/login", {
                replace: true
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Registration failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f5f8f6] lg:grid lg:grid-cols-2">

            {/* ==================================
                LEFT SIDE - BRAND BANNER
            ================================== */}

            <section className="relative hidden min-h-screen overflow-hidden bg-white lg:flex lg:items-center lg:justify-center">

                {/* BACKGROUND */}

                <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-slate-100" />

                {/* DECORATIVE SHAPES */}

                <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-100/50 blur-3xl" />

                <div className="absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-teal-100/50 blur-3xl" />

                {/* BANNER IMAGE */}

                <div className="relative z-10 flex h-full w-full items-center justify-center p-5 xl:p-10">

                    <img
                        src="/picklebook-banner.png"
                        alt="PickleBook - Pickleball Court Management"
                        className="max-h-[95vh] w-full object-contain"
                    />

                </div>

                {/* BOTTOM BRANDING */}

                <div className="absolute bottom-7 left-0 right-0 z-20 flex justify-center">

                    <div className="flex items-center gap-2 rounded-full border border-white/80 bg-white/80 px-5 py-2.5 shadow-lg shadow-slate-900/5 backdrop-blur-md">

                        <Trophy
                            size={16}
                            className="text-emerald-600"
                        />

                        <span className="text-xs font-semibold tracking-wide text-slate-600">
                            PLAY SMARTER. BOOK EASIER.
                        </span>

                    </div>

                </div>

            </section>

            {/* ==================================
                RIGHT SIDE - REGISTRATION
            ================================== */}

            <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-10 sm:px-10 lg:px-12 xl:px-20">

                {/* DECORATIVE BACKGROUND */}

                <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl" />

                <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-teal-100/50 blur-3xl" />

                {/* REGISTER CONTAINER */}

                <div className="relative z-10 w-full max-w-md">

                    {/* MOBILE LOGO */}

                    <div className="mb-8 flex items-center gap-3 lg:hidden">

                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">

                            <Trophy size={26} />

                        </div>

                        <div>

                            <h1 className="text-xl font-black tracking-tight text-slate-900">
                                PickleBook
                            </h1>

                            <p className="text-[10px] font-bold tracking-[0.2em] text-emerald-700">
                                COURT MANAGEMENT
                            </p>

                        </div>

                    </div>

                    {/* REGISTRATION CARD */}

                    <div className="rounded-[2rem] border border-white bg-white/90 p-7 shadow-2xl shadow-slate-900/5 backdrop-blur-xl sm:p-9">

                        {/* HEADER */}

                        <div className="mb-7">

                            <div className="mb-6 flex items-center justify-between">

                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-lg shadow-emerald-600/20">

                                    <UserPlus size={26} />

                                </div>

                                <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-2 text-emerald-700">

                                    <ShieldCheck size={14} />

                                    <span className="text-[10px] font-bold uppercase tracking-wider">
                                        Customer Registration
                                    </span>

                                </div>

                            </div>

                            <div className="mb-3 flex items-center gap-2">

                                <Sparkles
                                    size={15}
                                    className="text-emerald-600"
                                />

                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
                                    Join PickleBook
                                </p>

                            </div>

                            <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">

                                Create your

                                <span className="block text-emerald-600">
                                    Account.
                                </span>

                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-500">
                                Create your customer account and get ready
                                to book your favorite pickleball courts.
                            </p>

                        </div>

                        {/* ERROR MESSAGE */}

                        {error && (
                            <div
                                className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
                                role="alert"
                            >

                                <ShieldCheck
                                    size={18}
                                    className="mt-0.5 shrink-0"
                                />

                                <span>{error}</span>

                            </div>
                        )}

                        {/* REGISTRATION FORM */}

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4"
                        >

                            {/* FULL NAME */}

                            <div>

                                <label
                                    htmlFor="fullName"
                                    className="mb-2 block text-sm font-bold text-slate-700"
                                >
                                    Full Name
                                </label>

                                <div className="group relative">

                                    <User
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-emerald-600"
                                    />

                                    <input
                                        id="fullName"
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        autoComplete="name"
                                        maxLength={100}
                                        required
                                        disabled={loading}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-12 pr-4 text-sm font-medium text-slate-800 outline-none transition placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                                    />

                                </div>

                            </div>

                            {/* USERNAME */}

                            <div>

                                <label
                                    htmlFor="username"
                                    className="mb-2 block text-sm font-bold text-slate-700"
                                >
                                    Username
                                </label>

                                <div className="group relative">

                                    <UserRound
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-emerald-600"
                                    />

                                    <input
                                        id="username"
                                        type="text"
                                        name="username"
                                        value={formData.username}
                                        onChange={handleChange}
                                        placeholder="Choose a username"
                                        autoComplete="username"
                                        minLength={3}
                                        maxLength={30}
                                        required
                                        disabled={loading}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-12 pr-4 text-sm font-medium text-slate-800 outline-none transition placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                                    />

                                </div>

                            </div>

                            {/* PHONE NUMBER */}

                            <div>

                                <label
                                    htmlFor="phone"
                                    className="mb-2 block text-sm font-bold text-slate-700"
                                >
                                    Phone Number
                                    {/* <span className="ml-1 text-xs font-normal text-slate-400">
                                        (Optional)
                                    </span> */}
                                </label>

                                <div className="group relative">

                                    <Phone
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-emerald-600"
                                    />

                                    <input
                                        id="phone"
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your phone number"
                                        autoComplete="tel"
                                        maxLength={20}
                                        disabled={loading}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-12 pr-4 text-sm font-medium text-slate-800 outline-none transition placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                                    />

                                </div>

                            </div>

                            {/* PASSWORD */}

                            <div>

                                <label
                                    htmlFor="password"
                                    className="mb-2 block text-sm font-bold text-slate-700"
                                >
                                    Password
                                </label>

                                <div className="group relative">

                                    <LockKeyhole
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-emerald-600"
                                    />

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Minimum 8 characters"
                                        autoComplete="new-password"
                                        minLength={8}
                                        required
                                        disabled={loading}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3.5 pl-12 pr-12 text-sm font-medium text-slate-800 outline-none transition placeholder:font-normal placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                                    />

                                    {/* SHOW / HIDE PASSWORD */}

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword((previous) => !previous)
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-emerald-700"
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >

                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}

                                    </button>

                                </div>

                                <p className="mt-2 text-xs text-slate-400">
                                    Password must contain at least 8 characters.
                                </p>

                            </div>

                            {/* CREATE ACCOUNT BUTTON */}

                            <button
                                type="submit"
                                disabled={loading}
                                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 py-4 font-bold text-white shadow-lg shadow-emerald-600/20 transition duration-300 hover:-translate-y-0.5 hover:from-emerald-700 hover:to-emerald-800 hover:shadow-xl hover:shadow-emerald-600/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                            >

                                {loading ? (
                                    <>
                                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                        Creating account...
                                    </>
                                ) : (
                                    <>
                                        Create Account

                                        <ArrowRight
                                            size={19}
                                            className="transition-transform group-hover:translate-x-1"
                                        />
                                    </>
                                )}

                            </button>

                        </form>

                        {/* SIGN IN LINK - TEXT ONLY */}

                        <div className="mt-6 text-center">

                            <p className="text-sm text-slate-500">
                                Already have an account?{" "}

                                <Link
                                    to="/login"
                                    className="font-bold text-emerald-700 transition hover:text-emerald-800 hover:underline"
                                >
                                    Sign In
                                </Link>

                            </p>

                        </div>

                        {/* SECURITY INFORMATION */}

                        <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-6">

                            <ShieldCheck
                                size={16}
                                className="text-emerald-600"
                            />

                            <p className="text-xs text-slate-400">
                                Your account information is securely protected.
                            </p>

                        </div>

                    </div>

                    {/* FOOTER */}

                    <div className="mt-7 text-center">

                        <p className="text-xs font-medium text-slate-400">
                            © {new Date().getFullYear()} PickleBook. All rights reserved.
                        </p>

                        <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-700/70">
                            Play smarter. Book easier.
                        </p>

                    </div>

                </div>

            </section>

        </div>
    );
}
