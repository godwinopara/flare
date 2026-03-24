import PortalFooter from "@/features/portal-footer";
import PortalNav from "@/features/portal-navbar";
import { Outlet } from "react-router";

export default function PortalLayout() {
    return (
        <div>
            <PortalNav />
            <main className="flex-1">
                <Outlet />
            </main>
            <PortalFooter/>
        </div>
    );
}
