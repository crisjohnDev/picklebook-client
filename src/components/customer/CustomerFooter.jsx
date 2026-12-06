
export default function CustomerFooter() {
    return (
        <footer className="mt-auto border-t border-slate-100 bg-white">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row sm:text-left lg:px-8">
                <div>
                    <p className="font-black text-slate-800">
                        PickleBook
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                        Your courts. Better managed.
                    </p>
                </div>

                <p className="text-xs text-slate-400">
                    © {new Date().getFullYear()} PickleBook. All rights reserved.
                </p>

                <p className="text-xs font-semibold text-emerald-700">
                    Powered by MakerTech IT Solutions
                </p>
            </div>
        </footer>
    );
}
