
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LogOut, Menu, Trophy, UserCircle, X } from "lucide-react";
import { useState } from "react";

export default function CustomerNavbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-lg">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                        <Trophy size={22} />
                    </div>

                    <div>
                        <h1 className="text-xl font-black tracking-tight text-slate-900">
                            PickleBook
                        </h1>
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-emerald-600">
                            Customer Portal
                        </p>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-8 md:flex">
                    <Link
                        to="/"
                        className="text-sm font-semibold text-emerald-700"
                    >
                        Home
                    </Link>
                </nav>

                {/* Account */}
                <div className="hidden items-center gap-4 md:flex">
                    <div className="flex items-center gap-2">
                        <UserCircle size={21} className="text-emerald-600" />

                        <span className="text-sm font-semibold text-slate-700">
                            {user?.fullName || user?.username || "Customer"}
                        </span>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                        <LogOut size={16} />
                        Logout
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
                    aria-label="Toggle navigation"
                >
                    {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <div className="border-t border-slate-100 bg-white px-5 py-5 md:hidden">
                    <div className="mb-4 flex items-center gap-2">
                        <UserCircle size={20} className="text-emerald-600" />
                        <span className="text-sm font-semibold text-slate-700">
                            {user?.fullName || user?.username || "Customer"}
                        </span>
                    </div>

                    <Link
                        to="/"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-lg px-3 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
                    >
                        Home
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-3 text-sm font-bold text-red-600 hover:bg-red-50"
                    >
                        <LogOut size={17} />
                        Logout
                    </button>
                </div>
            )}
        </header>
    );
}
