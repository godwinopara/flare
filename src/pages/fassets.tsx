import { useState, useEffect, useRef } from "react";
import Layout from "@/layout/layout";

// ── Types ──────────────────────────────────────────────────────────────────
interface NavSection {
    id: string;
    label: string;
}

// ── TOC sections ──────────────────────────────────────────────────────────
const sections: NavSection[] = [
    { id: "what-is-fassets", label: "What is FAssets?" },
    { id: "how-it-works", label: "How it works" },
    { id: "use-cases", label: "Use cases" },
    { id: "start-building", label: "Start building with FAssets" },
];

// ── Floating balls data ────────────────────────────────────────────────────
const balls = [
    { cx: "4%",  cy: "12%", size: 52, pink: true },
    { cx: "11%", cy: "28%", size: 38, pink: false },
    { cx: "3%",  cy: "50%", size: 68, pink: true },
    { cx: "14%", cy: "68%", size: 44, pink: false },
    { cx: "7%",  cy: "82%", size: 30, pink: true },
    { cx: "19%", cy: "15%", size: 28, pink: false },
    { cx: "22%", cy: "44%", size: 46, pink: true },
    { cx: "17%", cy: "88%", size: 36, pink: false },
    { cx: "78%", cy: "8%",  size: 40, pink: true },
    { cx: "88%", cy: "22%", size: 56, pink: false },
    { cx: "82%", cy: "42%", size: 32, pink: true },
    { cx: "93%", cy: "58%", size: 50, pink: false },
    { cx: "76%", cy: "72%", size: 44, pink: true },
    { cx: "86%", cy: "85%", size: 36, pink: false },
    { cx: "72%", cy: "35%", size: 28, pink: true },
    { cx: "91%", cy: "10%", size: 24, pink: false },
];

// ── FAssets radial logo SVG ────────────────────────────────────────────────
const FAssetsLogo = () => (
    <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i / 16) * Math.PI * 2;
            const x1 = 40 + Math.cos(angle) * 18;
            const y1 = 40 + Math.sin(angle) * 18;
            const x2 = 40 + Math.cos(angle) * 34;
            const y2 = 40 + Math.sin(angle) * 34;
            return (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                    stroke="#111" strokeWidth="3.5" strokeLinecap="round" />
            );
        })}
        <circle cx="40" cy="40" r="10" fill="white" stroke="#111" strokeWidth="2" />
    </svg>
);

// ── Minting flow diagram ───────────────────────────────────────────────────
const MintingDiagram = () => (
    <div className="border border-gray-200 rounded-xl overflow-hidden mt-6">
        {/* Header bar */}
        <div className="flex items-center gap-3 px-6 py-3 border-b border-gray-200 bg-white">
            <img src="/images/Flare-2.svg" alt="Flare" className="h-5 w-auto" />
            <span className="text-gray-400 text-sm">|</span>
            <span className="text-sm text-gray-600">Foundation</span>
            <span className="text-gray-400 text-sm">|</span>
            <div className="flex items-center gap-1.5">
                <svg width="16" height="16" viewBox="0 0 80 80" fill="none">
                    {Array.from({ length: 12 }).map((_, i) => {
                        const angle = (i / 12) * Math.PI * 2;
                        return (
                            <line key={i}
                                x1={40 + Math.cos(angle) * 18} y1={40 + Math.sin(angle) * 18}
                                x2={40 + Math.cos(angle) * 32} y2={40 + Math.sin(angle) * 32}
                                stroke="#555" strokeWidth="4" strokeLinecap="round" />
                        );
                    })}
                </svg>
                <span className="text-sm text-gray-600">FAssets</span>
            </div>
        </div>

        {/* Diagram body */}
        <div className="bg-white p-6">
            <h4 className="font-semibold text-gray-900 mb-6">Minting flow of FAssets</h4>
            <div className="flex gap-4">
                {/* Left: Underlying Network */}
                <div className="bg-pink-50 rounded-xl p-5 w-[200px] flex-shrink-0">
                    <p className="text-xs text-gray-500 mb-6">Underlying Network</p>
                    <div className="space-y-10">
                        <div className="flex flex-col items-center gap-1">
                            <div className="w-10 h-10 border border-gray-400 rounded flex items-center justify-center">
                                <div className="w-5 h-5 rounded-full border border-pink-400" />
                            </div>
                            <span className="text-xs text-gray-600">Minter</span>
                        </div>
                        <div className="text-xs text-gray-500 text-center leading-tight">
                            3. Send underlying<br />to Agent
                        </div>
                        <div className="flex flex-col items-center gap-1">
                            <div className="w-10 h-10 border border-gray-400 rounded flex items-center justify-center">
                                <div className="w-5 h-5 rounded-full border border-pink-400" />
                            </div>
                            <span className="text-xs text-gray-600">Agent</span>
                        </div>
                    </div>
                </div>

                {/* Right: Flare */}
                <div className="bg-pink-50 rounded-xl p-5 flex-1">
                    <p className="text-xs text-gray-500 mb-4">Flare</p>
                    <div className="relative h-[260px]">
                        {/* Top row */}
                        <div className="absolute top-4 left-8 flex flex-col items-center gap-1">
                            <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-500"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                            </div>
                            <span className="text-xs text-gray-600">Minter</span>
                        </div>
                        <div className="absolute top-4 right-8 flex flex-col items-center gap-1">
                            <div className="w-9 h-9 border border-gray-400 rounded flex items-center justify-center">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-500"><path d="M9 12l2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg>
                            </div>
                            <span className="text-xs text-gray-600 text-center leading-tight">Asset manager<br/>contract</span>
                        </div>

                        {/* Arrows top */}
                        <div className="absolute top-8 left-24 right-24 flex flex-col gap-1.5">
                            <div className="flex items-center gap-1 text-xs text-gray-400">
                                <div className="flex-1 border-t border-dashed border-gray-300" />
                                <span className="whitespace-nowrap">1. Reserve Agent collateral</span>
                                <span>→</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-400">
                                <span>←</span>
                                <span className="whitespace-nowrap">5. Provide proof &amp; requests mint</span>
                                <div className="flex-1 border-t border-dashed border-gray-300" />
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-400">
                                <span>←</span>
                                <span className="whitespace-nowrap">6. Mint and Send</span>
                                <div className="flex-1 border-t border-dashed border-gray-300" />
                            </div>
                        </div>

                        {/* Bottom row */}
                        <div className="absolute bottom-4 left-8 flex flex-col items-center gap-1">
                            {/* FDC logo */}
                            <div className="w-9 h-9 flex items-center justify-center">
                                {Array.from({ length: 12 }).map(() => null)}
                                <svg width="36" height="36" viewBox="0 0 80 80">
                                    {Array.from({ length: 16 }).map((_, i) => {
                                        const a = (i / 16) * Math.PI * 2;
                                        return <line key={i} x1={40 + Math.cos(a)*18} y1={40 + Math.sin(a)*18} x2={40 + Math.cos(a)*34} y2={40 + Math.sin(a)*34} stroke="#111" strokeWidth="4" strokeLinecap="round"/>;
                                    })}
                                    <circle cx="40" cy="40" r="9" fill="white" stroke="#111" strokeWidth="2"/>
                                </svg>
                            </div>
                            <span className="text-xs text-gray-600">FDC</span>
                        </div>
                        <div className="absolute bottom-4 left-[40%] flex flex-col items-center gap-1">
                            <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-500"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                            </div>
                            <span className="text-xs text-gray-600 text-center leading-tight">Vault<br/>collateral</span>
                        </div>
                        <div className="absolute bottom-4 right-8 flex flex-col items-center gap-1">
                            <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gray-500"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
                            </div>
                            <span className="text-xs text-gray-600 text-center leading-tight">Pool collateral</span>
                        </div>

                        {/* Side labels */}
                        <div className="absolute right-[22%] top-16 text-xs text-gray-400">2. Lock collateral ↓</div>
                        <div className="absolute left-[28%] top-1/2 text-xs text-gray-400">4. Prove transaction<br/>with FDC →</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// ── Page ───────────────────────────────────────────────────────────────────
export default function FAssets() {
    const [activeSection, setActiveSection] = useState("what-is-fassets");
    const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

    useEffect(() => {
        const observers: IntersectionObserver[] = [];
        sections.forEach(({ id }) => {
            const el = sectionRefs.current[id];
            if (!el) return;
            const obs = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
                { rootMargin: "-30% 0px -60% 0px" }
            );
            obs.observe(el);
            observers.push(obs);
        });
        return () => observers.forEach((o) => o.disconnect());
    }, []);

    const scrollTo = (id: string) => {
        sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <Layout>
            {/* ── Hero ── */}
            <section className="relative bg-[#f2f2f2] overflow-hidden flex items-center justify-center min-h-[420px] py-16">
                {/* Floating balls */}
                {balls.map((b, i) => (
                    <div
                        key={i}
                        className="absolute pointer-events-none select-none"
                        style={{ left: b.cx, top: b.cy, width: b.size, height: b.size }}
                    >
                        <div
                            className="w-full h-full rounded-full"
                            style={{
                                background: b.pink
                                    ? "radial-gradient(circle at 35% 35%, #ff5fa0, #c8005a)"
                                    : "radial-gradient(circle at 35% 35%, #f0f0f0, #d0d0d0)",
                                boxShadow: b.pink
                                    ? "inset -3px -3px 8px rgba(0,0,0,0.2), 2px 4px 12px rgba(200,0,90,0.3)"
                                    : "inset -3px -3px 8px rgba(0,0,0,0.1), 2px 4px 10px rgba(0,0,0,0.1)",
                            }}
                        />
                    </div>
                ))}

                {/* Center content */}
                <div className="relative z-10 flex flex-col items-center text-center px-4">
                    <FAssetsLogo />
                    <p className="text-gray-600 mt-3 mb-2 text-sm tracking-wide">FAssets</p>
                    <h1 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-3">
                        Securely explore XRPfi
                    </h1>
                    <p className="text-gray-500 text-base lg:text-lg mb-8 max-w-md">
                        Bridge, trade, lend, and stake for greater liquidity in one DeFi hub.
                    </p>
                    <div className="flex items-center gap-5">
                        
                        <a    href="#"
                            className="bg-pink-700 hover:bg-pink-800 text-white text-sm font-semibold tracking-wider uppercase px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
                        >
                            PUT YOUR XRP to work ↗
                        </a>
                        <a href="#" className="text-pink-700 hover:text-pink-900 font-medium text-sm transition-colors">
                            Technical Support
                        </a>
                    </div>
                </div>
            </section>

            {/* ── Body: TOC sidebar + content ── */}
            <div className="container-mx flex gap-16 py-16">

                {/* ── Sticky TOC sidebar ── */}
                <aside className="hidden lg:block w-[200px] flex-shrink-0">
                    <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">
                        On this page
                    </p>
                    <ul className="space-y-3">
                        {sections.map(({ id, label }) => (
                            <li key={id}>
                                <button
                                    onClick={() => scrollTo(id)}
                                    className={`text-left text-sm transition-colors flex items-center gap-2 ${
                                        activeSection === id
                                            ? "text-gray-900 font-medium"
                                            : "text-gray-400 hover:text-gray-700"
                                    }`}
                                >
                                    {activeSection === id && (
                                        <span className="w-1 h-4 bg-pink-700 rounded-full flex-shrink-0" />
                                    )}
                                    {label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </aside>

                {/* ── Main content ── */}
                <main className="flex-1 min-w-0 space-y-20">

                    {/* § What is FAssets */}
                    <section
                        id="what-is-fassets"
                        ref={(el) => { sectionRefs.current["what-is-fassets"] = el; }}
                        className="scroll-mt-24"
                    >
                        <h2 className="text-3xl font-semibold text-gray-900 mb-6">
                            What is the FAssets system?
                        </h2>
                        <p className="text-2xl text-gray-500 leading-relaxed mb-6">
                            FAssets turn non-smart contract-enabled cryptocurrencies like XRP, BTC,
                            and DOGE into assets that can be used in DeFi — securely, scalably, and
                            with full custody retained. FAssets v1.2 is now live on Flare mainnet,
                            starting with FXRP.
                        </p>
                        <p className="text-gray-500 leading-relaxed mb-4">
                            FXRP is a 1:1, overcollateralized ERC-20 representation of XRP on Flare,
                            non-custodial and onchain verified via Flare's enshrined data protocols
                            (the Flare Time Series Oracle and the Flare Data Connector). It adds
                            utility to XRP by providing them with non-custodial and decentralized
                            access to Flare's DeFi ecosystem and beyond.
                        </p>
                        <p className="text-gray-500 leading-relaxed mb-4">
                            Because FAssets is a system built for all large market cap, non-smart
                            contract assets (e.g. BTC, DOGE, XLM), support for more assets is coming.
                        </p>
                        <p className="text-gray-900 leading-relaxed font-medium mb-8">
                            XRP is live on Flare mainnet. You can bridge XRP to Flare, use it in
                            DeFi, and stake it via{" "}
                            <a href="#" className="text-pink-700 hover:text-pink-900 font-semibold">
                                Firelight ↗
                            </a>{" "}
                            today.
                        </p>

                        {/* Mint / Stake cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                            {[
                                { label: "Mint", gradient: "from-pink-500 to-pink-600" },
                                { label: "Stake", gradient: "from-orange-400 to-orange-500" },
                            ].map(({ label, gradient }) => (
                                <a
                                    key={label}
                                    href="#"
                                    className="flex items-center gap-5 bg-pink-50 hover:bg-pink-100 transition-colors rounded-xl px-6 py-5"
                                >
                                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0`}>
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                                            <path d="M6.5 2.5L17.5 12L6.5 21.5" strokeWidth="2" stroke="white" fill="none" strokeLinecap="round"/>
                                        </svg>
                                    </div>
                                    <span className="text-pink-700 font-semibold text-lg">
                                        {label} →
                                    </span>
                                </a>
                            ))}
                        </div>

                        {/* Mint FAssets dApps */}
                        <h3 className="text-xl font-semibold text-gray-900 mb-5">
                            Mint FAssets on your preferred dApp
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                { name: "Oracle Daemon", emoji: "🦄" },
                                { name: "AU", emoji: "🔥" },
                                { name: "Luminite", emoji: "✨" },
                                { name: "Oxen Flow", emoji: "⭕" },
                            ].map(({ name, emoji }) => (
                                <a
                                    key={name}
                                    href="#"
                                    className="flex items-center gap-4 bg-pink-50 hover:bg-pink-100 transition-colors rounded-xl px-5 py-4"
                                >
                                    <span className="text-3xl">{emoji}</span>
                                    <span className="text-pink-700 font-semibold">{name} →</span>
                                </a>
                            ))}
                        </div>
                    </section>

                    {/* § How it works */}
                    <section
                        id="how-it-works"
                        ref={(el) => { sectionRefs.current["how-it-works"] = el; }}
                        className="scroll-mt-24"
                    >
                        <h2 className="text-3xl font-semibold text-gray-900 mb-8">
                            How it works: Minting flow of FAssets
                        </h2>
                        <ol className="space-y-6">
                            {[
                                {
                                    title: "User Initiates Minting",
                                    body: "A user on the XRPL sends their XRP to a registered agent's XRPL address and pays a collateral reservation fee in FLR.",
                                },
                                {
                                    title: "Agent Receives XRP & Provides Collateral",
                                    body: "The agent, who operates on both XRPL and Songbird, receives the XRP and provides collateral on Songbird to back the minting. The collateral is a mix of XRP, FLR (or SGB), and stablecoins. The total collateral value must be at least 1.3x the value of the FXRP being minted, as required by the safety collateral ratio — ensuring system security and protection against price volatility.",
                                },
                                {
                                    title: "FXRP is Minted on Songbird",
                                    body: "Once the collateral is locked and the receipt of XRP is verified via the Flare Data Connector, the system mints the corresponding amount of FXRP and delivers it to the user on Songbird.",
                                },
                                {
                                    title: "(Optional) Collateral Support from Community Pool",
                                    body: "Additional collateral can be provided by liquidity providers via community pools. These providers contribute FLR (or SGB) to agents' collateral reserves and, in return, earn a share of minting fees.",
                                },
                            ].map(({ title, body }, i) => (
                                <li key={i} className="flex gap-5">
                                    <span className="flex-shrink-0 text-gray-400 font-medium text-sm mt-1">
                                        {i + 1}.
                                    </span>
                                    <p className="text-gray-600 leading-relaxed">
                                        <span className="font-bold text-gray-900">{title}: </span>
                                        {body}
                                    </p>
                                </li>
                            ))}
                        </ol>

                        <MintingDiagram />
                    </section>

                    {/* § Use cases */}
                    <section
                        id="use-cases"
                        ref={(el) => { sectionRefs.current["use-cases"] = el; }}
                        className="scroll-mt-24"
                    >
                        <h2 className="text-3xl font-semibold text-gray-900 mb-8">
                            Use cases: FAssets power a variety of DeFi use cases
                        </h2>
                        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                            {[
                                {
                                    icon: "⭕",
                                    title: "Cross-Chain Yield Farming",
                                    body: "Users can convert their BTC, XRP, or DOGE into FAssets and participate in yield farming strategies on Flare-based DeFi platforms — earning rewards in ways not possible on their native chains.",
                                },
                                {
                                    icon: "📄",
                                    title: "Collateral for DeFi Loans",
                                    body: "FAssets unlock liquidity without requiring users to sell their underlying holdings. They can be used as collateral to take out stablecoin loans or crypto-backed loans on Flare-powered lending protocols.",
                                },
                                {
                                    icon: "📖",
                                    title: "Staking",
                                    body: "With the upcoming staking protocol, we're adding a native yield layer to XRP — not just through staking itself, but by making it composable, secure, and fully integrated with DeFi. This lays the foundation for a new incentive economy around XRP, made possible by FAssets.",
                                },
                            ].map(({ icon, title, body }) => (
                                <div key={title} className="p-8 first:pt-0 lg:first:pt-8 first:lg:pl-0">
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="text-3xl">{icon}</span>
                                        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                                    </div>
                                    <p className="text-gray-500 leading-relaxed text-sm">{body}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* § Start building */}
                    <section
                        id="start-building"
                        ref={(el) => { sectionRefs.current["start-building"] = el; }}
                        className="scroll-mt-24"
                    >
                        <h2 className="text-3xl font-semibold text-gray-900 mb-6">
                            Start building with FAssets
                        </h2>
                        <p className="text-gray-500 leading-relaxed mb-6">
                            FAssets is open for developers. Explore the documentation, run a local
                            agent, and start integrating non-smart-contract assets into your DeFi
                            application today.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            
                             <a href="https://dev.flare.network/fassets"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-pink-700 hover:bg-pink-800 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
                            >
                                Read the docs ↗
                            </a>
                            
                            <a href="#"
                                className="border border-gray-300 hover:border-gray-500 text-gray-700 text-sm font-medium px-6 py-3 rounded-lg transition-colors"
                            >
                                Join Discord
                            </a>
                        </div>
                    </section>

                </main>
            </div>
        </Layout>
    );
}