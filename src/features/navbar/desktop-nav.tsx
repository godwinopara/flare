import { Link } from "react-router";
import NavBtn from "./nav-btn";
import { useEffect, useState } from "react";
import SubNav from "./subnav";

export default function DesktopNav() {
    const [showHeader, setShowHeader] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [activeNav, setActiveNav] = useState<string | null>(null);

    const handleScroll = () => {
        const currentScrollY = window.scrollY;
        if (currentScrollY > lastScrollY && currentScrollY > 50) {
            setShowHeader(false);
        } else {
            setShowHeader(true);
        }

        setLastScrollY(currentScrollY);
    };

    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
        //eslint-disable-next-line
    }, [lastScrollY]);

    useEffect(() => {
        if (activeNav) {
            document.body.style.overflowY = "hidden";
            setShowHeader(true);
        } else {
            document.body.style.overflowY = "scroll";
        }

        return () => {
            document.body.style.overflowY = "scroll";
        };
    }, [activeNav]);

    const toggleNav = (navName: string) => {
        setActiveNav(activeNav === navName ? null : navName);
    };

    return (
        <>
            <header
                className={`py-11 sticky top-0 left-0 w-full  border z-1000 bg-white transition-transform duration-600 ${
                    showHeader ? "translate-y-0" : "-translate-y-full"
                }`}
            >
                <div className="flex items-center justify-between container-mx">
                    <div className="w-[30%]">
                        <Link to="/">
                            <img src="/images/Flare-2.svg" alt="" className="w-[150px] h-auto" />
                        </Link>
                    </div>
                    <nav className="w-[65%] ml-auto">
                        <ul className="flex items-center justify-end gap-x-4">
                            <li className="relative">
                                <NavBtn
                                    title="Participate"
                                    isActive={activeNav === "participate"}
                                    onClick={() => toggleNav("participate")}
                                />
                            </li>
                            <li>
                                <NavBtn
                                    title="Products"
                                    isActive={activeNav === "products"}
                                    onClick={() => toggleNav("products")}
                                />
                            </li>
                            <li>
                                <NavBtn
                                    title="Developers"
                                    isActive={activeNav === "developers"}
                                    onClick={() => toggleNav("developers")}
                                />
                            </li>
                            <li>
                                <NavBtn
                                    title="Networks"
                                    isActive={activeNav === "networks"}
                                    onClick={() => toggleNav("networks")}
                                />
                            </li>
                            <li>
                                <NavBtn
                                    title="News & Events"
                                    isActive={activeNav === "news"}
                                    onClick={() => toggleNav("news")}
                                />
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>
            <SubNav activeSubNav={activeNav} />
        </>
    );
}
