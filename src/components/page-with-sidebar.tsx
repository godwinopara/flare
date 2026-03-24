import type { ReactNode } from "react";
import Sidebar from "./sidebar";

interface IPageWithSidebar {
    sidebarLinks: { id: string; label: string }[];
    onClick: (id: string) => void;
    activeLink: string;
    children: ReactNode;
}

export default function PageWithSidebar({
    sidebarLinks,
    children,
    activeLink,
    onClick,
}: IPageWithSidebar) {
    return (
        <div className="flex gap-x-5 container-mx my-16">
            <Sidebar links={sidebarLinks} activeLink={activeLink} onClick={onClick} />
            <div className="flex-1 space-y-6">{children}</div>
        </div>
    );
}
