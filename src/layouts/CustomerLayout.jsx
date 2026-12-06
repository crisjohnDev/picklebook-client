
import { Outlet } from "react-router-dom";

import CustomerNavbar from "../components/customer/CustomerNavbar";
import CustomerFooter from "../components/customer/CustomerFooter";

export default function CustomerLayout() {
    return (
        <div className="flex min-h-screen flex-col bg-[#f8faf9]">
            <CustomerNavbar />

            <main className="flex-1">
                <Outlet />
            </main>

            <CustomerFooter />
        </div>
    );
}
