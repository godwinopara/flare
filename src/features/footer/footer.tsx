import { Link } from "react-router";
import FooterSocials from "./footer-socials";

const exploreLinks = [
    { label: "Flarescan", href: "https://flarescan.com", external: true },
    { label: "Flare Portal", href: "/portal", external: false },
    { label: "Systems Explorer", href: "https://flare-explorer.flare.network", external: true },
    { label: "Developer Hub", href: "https://dev.flare.network", external: true },
];

const flareLinks = [
    { label: "Flare Store", href: "https://store.flare.network", external: true },
    { label: "Careers", href: "/careers", external: false },
    { label: "Newsletter", href: "/newsletter", external: false },
    { label: "Whitepapers", href: "/whitepapers", external: false },
    { label: "FLR", href: "https://flare.network/flr", external: true },
];

const ExternalArrow = () => (
    <span className="inline-block ml-1 text-gray-400 text-xs">↗</span>
);

export default function Footer() {
    return (
        <footer className="border-t px-3 lg:px-0 border-gray-200 py-10 bg-white">
            <div className="container-mx flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-32">

                {/* ── Left: branding + legal + socials ── */}
                <div className="flex flex-col gap-5 lg:min-w-[400px]">
                    {/* Logo + tagline */}
                    <div className="flex items-center gap-4">
                        <Link to="/">
                            <img
                                src="/images/Flare-2.svg"
                                alt="Flare logo"
                                className="h-7 w-auto"
                            />
                        </Link>
                        <span className="border-l border-gray-300 pl-4 text-gray-800 text-lg lg:text-2xl font-medium">
                            The blockchain for data
                        </span>
                    </div>

                    {/* Legal links + copyright */}
                    <div className="flex items-center flex-wrap gap-y-2 text-sm text-gray-400">
                        {[
                            { label: "Support", href: "/support" },
                            { label: "Brand Assets", href: "/brand" },
                            { label: "Terms & Conditions", href: "/terms" },
                            { label: "UK Disclaimer", href: "/uk-disclaimer" },
                        ].map((link, i) => (
                            <span key={link.label} className="flex items-center">
                                <Link
                                    to={link.href}
                                    className="hover:text-gray-700 transition-colors px-3 first:pl-0"
                                >
                                    {link.label}
                                </Link>
                                {i < 3 && (
                                    <span className="text-gray-300 select-none">|</span>
                                )}
                            </span>
                        ))}
                        <div className="pl-3 text-gray-400">
                            <span className="text-gray-300 select-none">|</span>
                            <span className="pl-3">© Flare {new Date().getFullYear()}</span>
                        </div>
                    </div>

                    {/* Social icons */}
                    <FooterSocials />
                </div>

                {/* ── Right: link columns ── */}
                {/* On mobile: 2-col grid side by side. On lg: flex row with gap */}
                <div className="grid grid-cols-2 lg:flex lg:flex-row gap-8 lg:gap-16 lg:pt-1">
                    {/* Explore */}
                    <div>
                        <h3 className="text-xs font-semibold tracking-[0.12em] text-gray-400 uppercase mb-5">
                            Explore
                        </h3>
                        <ul className="space-y-4">
                            {exploreLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.href}
                                        target={link.external ? "_blank" : undefined}
                                        rel={link.external ? "noopener noreferrer" : undefined}
                                        className="text-gray-500 hover:text-gray-800 transition-colors text-sm"
                                    >
                                        {link.label}
                                        {link.external && <ExternalArrow />}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Flare */}
                    <div>
                        <h3 className="text-xs font-semibold tracking-[0.12em] text-gray-400 uppercase mb-5">
                            Flare
                        </h3>
                        <ul className="space-y-4">
                            {flareLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        to={link.href}
                                        target={link.external ? "_blank" : undefined}
                                        rel={link.external ? "noopener noreferrer" : undefined}
                                        className="text-gray-500 hover:text-gray-800 transition-colors text-sm"
                                    >
                                        {link.label}
                                        {link.external && <ExternalArrow />}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

            </div>
        </footer>
    );
}