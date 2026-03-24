import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router";
import FlareTokenDropdown from "./flare-token-dropdown";

export default function DesktopPortal() {
    const navlinks = ["Account", "Staking", "USDTO", "Voting", "Management"];
    const { pathname } = useLocation();

    const isActive = (link: string) =>
        pathname === `/portal/${link.toLowerCase()}`;

    return (
        // bg-white h-23.5 max-h-23.5 border-b border-primary-gray5 flex items-center
        <header className="border-b border-primary-gray5">
        <nav className="hidden bg-white max-h-full lg:flex justify-between items-center container-mx px-8">
            <Link to="/portal" className="w-[10%]">
                <img src="/images/flare-full-dark.svg" alt="flare logo" className="max-w-full" />
            </Link>
            <ul className="flex gap-x-8">
                {navlinks.map((link, index) => (
                    <li
                        key={index}
                        className={`text-xl py-5 border-b-2 transition-colors ${
                            isActive(link)
                                ? "border-black text-black font-medium"
                                : "border-transparent hover:border-black"
                        }`}
                    >
                        <Link to={`/portal/${link.toLowerCase()}`}>{link}</Link>
                    </li>
                ))}
            </ul>
            <div className="flex items-center gap-2">
                <FlareTokenDropdown />
                <Button className="bg-white border border-black px-8 py-6 rounded-[30.008px] text-base font-medium text-black shadow-none hover:bg-white hover:border-primary-1 hover:text-primary-1">
                    Connect Wallet
                </Button>
            </div>
        </nav>
        </header>
    );
}