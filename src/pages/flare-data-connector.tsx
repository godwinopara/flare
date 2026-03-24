import { useState, useEffect, useRef } from "react";
import Layout from "@/layout/layout";

// ── Types ──────────────────────────────────────────────────────────────────
interface NavSection {
    id: string;
    label: string;
}

const sections: NavSection[] = [
    { id: "what-is-fdc", label: "What is FDC?" },
    { id: "integrate-fdc", label: "Integrate FDC" },
    { id: "use-cases", label: "Use cases" },
];

// ── Reused ball data ───────────────────────────────────────────────────────
const heroBalls = [
    { cx: "3%",  cy: "8%",  size: 48, pink: true },
    { cx: "10%", cy: "25%", size: 36, pink: false },
    { cx: "4%",  cy: "48%", size: 64, pink: true },
    { cx: "15%", cy: "65%", size: 40, pink: false },
    { cx: "8%",  cy: "80%", size: 28, pink: true },
    { cx: "20%", cy: "14%", size: 26, pink: false },
    { cx: "23%", cy: "42%", size: 44, pink: true },
    { cx: "18%", cy: "88%", size: 34, pink: false },
    { cx: "77%", cy: "6%",  size: 38, pink: true },
    { cx: "87%", cy: "20%", size: 54, pink: false },
    { cx: "81%", cy: "40%", size: 30, pink: true },
    { cx: "92%", cy: "56%", size: 48, pink: false },
    { cx: "75%", cy: "70%", size: 42, pink: true },
    { cx: "85%", cy: "84%", size: 34, pink: false },
    { cx: "71%", cy: "33%", size: 26, pink: true },
    { cx: "90%", cy: "9%",  size: 22, pink: false },
];

const ctaBalls = [
    { cx: "2%",  cy: "15%", size: 36, pink: true },
    { cx: "8%",  cy: "40%", size: 50, pink: false },
    { cx: "3%",  cy: "65%", size: 28, pink: true },
    { cx: "13%", cy: "80%", size: 42, pink: false },
    { cx: "7%",  cy: "90%", size: 22, pink: true },
    { cx: "18%", cy: "25%", size: 32, pink: false },
    { cx: "78%", cy: "10%", size: 44, pink: true },
    { cx: "86%", cy: "35%", size: 30, pink: false },
    { cx: "82%", cy: "60%", size: 52, pink: true },
    { cx: "91%", cy: "78%", size: 26, pink: false },
    { cx: "74%", cy: "88%", size: 38, pink: true },
    { cx: "88%", cy: "50%", size: 20, pink: false },
];

// ── Shared components ──────────────────────────────────────────────────────
const Ball = ({ cx, cy, size, pink }: { cx: string; cy: string; size: number; pink: boolean }) => (
    <div
        className="absolute pointer-events-none select-none"
        style={{ left: cx, top: cy, width: size, height: size }}
    >
        <div
            className="w-full h-full rounded-full"
            style={{
                background: pink
                    ? "radial-gradient(circle at 35% 35%, #ff5fa0, #c8005a)"
                    : "radial-gradient(circle at 35% 35%, #f0f0f0, #d0d0d0)",
                boxShadow: pink
                    ? "inset -3px -3px 8px rgba(0,0,0,0.2), 2px 4px 12px rgba(200,0,90,0.3)"
                    : "inset -3px -3px 8px rgba(0,0,0,0.1), 2px 4px 10px rgba(0,0,0,0.1)",
            }}
        />
    </div>
);

const FDCLogo = ({ size = 80 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        {Array.from({ length: 20 }).map((_, i) => {
            const angle = (i / 20) * Math.PI * 2;
            const x1 = 40 + Math.cos(angle) * 20;
            const y1 = 40 + Math.sin(angle) * 20;
            const x2 = 40 + Math.cos(angle) * 36;
            const y2 = 40 + Math.sin(angle) * 36;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#111" strokeWidth="3" strokeLinecap="round" />;
        })}
    </svg>
);

// ── FDC flow diagram ───────────────────────────────────────────────────────
const FDCDiagram = () => (
    <div className="mt-8 overflow-x-auto">
        <div className="flex items-center gap-3 min-w-[700px]">
            {/* Data Sources */}
            <div className="border border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center gap-3 w-[140px] flex-shrink-0">
                <p className="text-xs text-gray-500 font-medium">Data Sources</p>
                <div className="flex items-center gap-1.5">
                    {/* BTC */}
                    <div className="w-7 h-7 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold">₿</div>
                    {/* DOGE */}
                    <div className="w-7 h-7 rounded-full bg-yellow-400 flex items-center justify-center text-white text-xs font-bold">Ð</div>
                    {/* XRP */}
                    <div className="w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center text-white text-xs font-bold">✕</div>
                    {/* XLM */}
                    <div className="w-7 h-7 rounded-full bg-gray-600 flex items-center justify-center text-white text-xs font-bold">✕</div>
                </div>
            </div>

            <span className="text-gray-400 text-lg flex-shrink-0">→</span>

            {/* 100 Data Providers */}
            <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    {[0,1,2,3,4,5].map(i => {
                        const angle = (i/6)*Math.PI*2 - Math.PI/2;
                        return <circle key={i} cx={20+Math.cos(angle)*14} cy={20+Math.sin(angle)*14} r="3" fill="#c8184a" opacity={i===0?1:0.4}/>;
                    })}
                    <circle cx="20" cy="20" r="3" fill="#c8184a" opacity="0.3"/>
                </svg>
                <p className="text-xs text-gray-600 text-center leading-tight">100 Data<br/>Providers</p>
            </div>

            <span className="text-gray-400 text-lg flex-shrink-0">→</span>

            {/* FDC box */}
            <div className="border border-dashed border-pink-200 bg-pink-50 rounded-xl p-4 flex-shrink-0">
                <p className="text-xs text-gray-500 font-medium text-center mb-3">FDC</p>
                <div className="flex gap-6">
                    {/* Verifier */}
                    <div className="flex flex-col items-center gap-2">
                        <p className="text-xs text-gray-500">Verifier</p>
                        <div className="border border-dashed border-gray-300 rounded-lg p-3 flex flex-col items-center gap-2">
                            <svg width="32" height="22" viewBox="0 0 32 22" fill="none">
                                <ellipse cx="16" cy="11" rx="15" ry="10" stroke="#555" strokeWidth="1.5"/>
                                <circle cx="16" cy="11" r="5" stroke="#555" strokeWidth="1.5"/>
                            </svg>
                            <p className="text-xs text-gray-500">Reads data</p>
                        </div>
                    </div>
                    {/* Attestor */}
                    <div className="flex flex-col items-center gap-2">
                        <p className="text-xs text-gray-500">Attestor</p>
                        <div className="border border-dashed border-gray-300 rounded-lg p-3 flex items-end gap-3">
                            <div className="flex flex-col items-center gap-1">
                                <svg width="32" height="22" viewBox="0 0 32 22" fill="none">
                                    <ellipse cx="16" cy="11" rx="15" ry="10" stroke="#555" strokeWidth="1.5"/>
                                    <circle cx="16" cy="11" r="5" stroke="#555" strokeWidth="1.5"/>
                                </svg>
                                <p className="text-xs text-gray-500">Bit Voting</p>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                                <svg width="32" height="22" viewBox="0 0 32 22" fill="none">
                                    <ellipse cx="16" cy="11" rx="15" ry="10" stroke="#555" strokeWidth="1.5"/>
                                    <circle cx="16" cy="11" r="5" fill="#c8184a"/>
                                </svg>
                                <p className="text-xs text-gray-500">Commit<br/>Reveal</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <span className="text-gray-400 text-lg flex-shrink-0">→</span>

            {/* Epoch */}
            <div className="bg-gray-100 rounded-xl p-4 flex flex-col items-center gap-2 flex-shrink-0 w-[110px]">
                <div className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center">
                    <span className="text-xs font-bold text-pink-700">90</span>
                </div>
                <p className="text-xs text-gray-600 text-center leading-tight">Every voting<br/>epoch 90s</p>
            </div>

            <span className="text-gray-400 text-lg flex-shrink-0">→</span>

            {/* Application Contracts */}
            <div className="bg-gray-100 rounded-xl p-4 flex flex-col items-center gap-2 flex-shrink-0 w-[110px]">
                <div className="w-10 h-10 flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c8184a" strokeWidth="1.5">
                        <rect x="4" y="2" width="16" height="20" rx="2"/>
                        <path d="M9 7h6M9 11h6M9 15h4"/>
                        <circle cx="17" cy="17" r="4" fill="white" stroke="#c8184a"/>
                        <path d="M15.5 17l1 1 2-2" stroke="#c8184a" strokeWidth="1.2"/>
                    </svg>
                </div>
                <p className="text-xs text-gray-600 text-center leading-tight">Application<br/>Contracts</p>
            </div>
        </div>
    </div>
);

// ── Dot cube illustration ──────────────────────────────────────────────────
const DotCube = () => (
    <svg viewBox="0 0 300 260" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {(() => {
            const dots = [];
            const cols = 16, rows = 14, sp = 14;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const x = 60 + c * sp;
                    const y = 60 + r * sp;
                    const dist = Math.sqrt(Math.pow(c - cols/2, 2) + Math.pow(r - rows/2, 2));
                    const op = Math.max(0.1, 1 - dist / 12);
                    const isRed = (r + c) % 3 !== 0;
                    dots.push(<circle key={`f${r}${c}`} cx={x} cy={y} r={2} fill={isRed ? "#c8184a" : "#e8a0b4"} opacity={op}/>);
                }
            }
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < 7; c++) {
                    const x = 60 + cols * sp + c * sp * 0.65;
                    const y = 60 + r * sp - c * sp * 0.55;
                    dots.push(<circle key={`s${r}${c}`} cx={x} cy={y} r={2} fill="#c8184a" opacity={Math.max(0.05, 0.5 - c/9)}/>);
                }
            }
            for (let r = 0; r < 7; r++) {
                for (let c = 0; c < cols; c++) {
                    const x = 60 + c * sp + r * sp * 0.65;
                    const y = 60 - r * sp * 0.55;
                    dots.push(<circle key={`t${r}${c}`} cx={x} cy={y} r={2} fill="#c8184a" opacity={Math.max(0.05, 0.5 - r/9)}/>);
                }
            }
            return dots;
        })()}
    </svg>
);

// ── Page ───────────────────────────────────────────────────────────────────
export default function FlareDataConnector() {
    const [activeSection, setActiveSection] = useState("what-is-fdc");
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

    const scrollTo = (id: string) =>
        sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });

    return (
        <Layout>
            {/* ── Hero ── */}
            <section className="relative bg-[#f2f2f2] overflow-hidden flex items-center justify-center min-h-[420px] py-16">
                {heroBalls.map((b, i) => <Ball key={i} {...b} />)}
                <div className="relative z-10 flex flex-col items-center text-center px-4">
                    <FDCLogo size={88} />
                    <p className="text-gray-600 mt-3 mb-2 text-sm tracking-wide">Flare Data Connector</p>
                    <h1 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-3 max-w-2xl leading-tight">
                        Secure, Reliable Data from Anywhere
                    </h1>
                    <p className="text-gray-500 text-base lg:text-lg mb-8 max-w-md">
                        Flare Data Connector brings verified external blockchain and internet data securely to Flare.
                    </p>
                    <div className="flex items-center gap-4">
                        <a href="#" className="bg-pink-700 hover:bg-pink-800 text-white text-sm font-semibold px-7 py-3 rounded-lg transition-colors">
                            Integrate
                        </a>
                        <a href="#" className="border border-gray-300 hover:border-gray-500 bg-white text-gray-700 text-sm font-medium px-7 py-3 rounded-lg transition-colors">
                            Contact us
                        </a>
                    </div>
                </div>
            </section>

            {/* ── Body ── */}
            <div className="container-mx flex gap-16 py-16">

                {/* ── Sticky TOC ── */}
                <aside className="hidden lg:block w-[180px] flex-shrink-0 sticky top-24 self-start">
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

                {/* ── Main ── */}
                <main className="flex-1 min-w-0 space-y-24">

                    {/* § What is FDC */}
                    <section
                        id="what-is-fdc"
                        ref={(el) => { sectionRefs.current["what-is-fdc"] = el; }}
                        className="scroll-mt-24"
                    >
                        <h2 className="text-3xl font-semibold text-gray-900 mb-6">What is FDC?</h2>
                        <p className="text-2xl text-gray-400 leading-relaxed mb-10">
                            Flare Data Connector (FDC) brings reliable, secure, and verified data
                            from other blockchains and the internet to power smart contracts on Flare.
                        </p>

                        <h3 className="text-xl font-semibold text-gray-900 mb-4">How it works</h3>
                        <FDCDiagram />

                        {/* Blockchain & Internet Data */}
                        <div className="mt-16">
                            <h3 className="text-xl font-semibold text-gray-900 mb-8">
                                Blockchain and Internet Data
                            </h3>
                            <div className="flex items-center gap-8 flex-wrap">
                                {[
                                    { label: "flare",    color: "#e4003a", img: "/images/Flare-2.svg", useImg: true },
                                    { label: "XRP",      symbol: "XRP",    color: "#000" },
                                    { label: "bitcoin",  symbol: "₿itcoin", color: "#f7931a", bg: "#fff8ee" },
                                    { label: "DOGECOIN", symbol: "DOGECOIN", color: "#c2a633", bg: "#fffbea" },
                                    { label: "ethereum", symbol: "ethereum", color: "#627eea", bg: "#f5f6ff" },
                                    { label: "WEB 2",    symbol: "WEB 2",   color: "#2563eb", border: true },
                                ].map(({ label, symbol, color, img, useImg, border }) => (
                                    <div key={label} className="flex items-center gap-2">
                                        {useImg ? (
                                            <img src={img} alt={label} className="h-6 w-auto" />
                                        ) : border ? (
                                            <span
                                                className="text-sm font-bold px-3 py-1 rounded border-2"
                                                style={{ color, borderColor: color }}
                                            >
                                                {symbol}
                                            </span>
                                        ) : (
                                            <span className="text-base font-semibold" style={{ color }}>
                                                {symbol}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* § Integrate FDC */}
                    <section
                        id="integrate-fdc"
                        ref={(el) => { sectionRefs.current["integrate-fdc"] = el; }}
                        className="scroll-mt-24"
                    >
                        <div className="bg-[#f0efef] rounded-2xl overflow-hidden flex items-center justify-between px-10 py-12 relative min-h-[220px]">
                            {/* Left content */}
                            <div className="relative z-10 max-w-xs">
                                <h2 className="text-3xl font-semibold text-gray-900 mb-3">
                                    Integrate FDC
                                </h2>
                                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                                    Leverage FDC's external blockchain and internet data in your application today.
                                </p>
                                <div className="flex items-center gap-3">
                                    <a href="#" className="bg-pink-700 hover:bg-pink-800 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors">
                                        Get started
                                    </a>
                                    <a href="#" className="border border-gray-300 hover:border-gray-500 bg-white text-gray-700 text-sm font-medium px-6 py-3 rounded-lg transition-colors">
                                        Contact us
                                    </a>
                                </div>
                            </div>

                            {/* Right: dot cube */}
                            <div className="absolute right-0 top-0 bottom-0 w-[45%] pointer-events-none">
                                <DotCube />
                            </div>

                            {/* Floating small dots */}
                            {[
                                { top: "20%", left: "42%", size: 8, pink: true },
                                { top: "70%", left: "48%", size: 6, pink: false },
                                { top: "40%", left: "55%", size: 5, pink: true },
                                { top: "15%", right: "8%", size: 7, pink: false },
                                { top: "80%", right: "12%", size: 6, pink: true },
                            ].map((d, i) => (
                                <div
                                    key={i}
                                    className="absolute rounded-full pointer-events-none"
                                    style={{
                                        top: d.top,
                                        left: "left" in d ? d.left : undefined,
                                        right: "right" in d ? d.right : undefined,
                                        width: d.size,
                                        height: d.size,
                                        background: d.pink ? "#c8184a" : "#d0d0d0",
                                        opacity: 0.7,
                                    }}
                                />
                            ))}
                        </div>
                    </section>

                    {/* § Use cases */}
                    <section
                        id="use-cases"
                        ref={(el) => { sectionRefs.current["use-cases"] = el; }}
                        className="scroll-mt-24"
                    >
                        <h2 className="text-3xl font-semibold text-gray-900 mb-2">Use cases</h2>
                        <p className="text-xl text-gray-700 mb-10">
                            FDC powers a variety of DeFi use cases
                        </p>

                        {/* Two-col use case cards */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 mb-16">
                            {[
                                {
                                    title: "FAssets",
                                    linkLabel: "FAssets",
                                    linkHref: "/products/fassets",
                                    body: "allows non smart contract tokens like BTC, DOGE and XRP to be used with smart contracts on Flare. The FDC is used to verify that a required action, such as a token transfer, has taken place on a different chain.",
                                },
                                {
                                    title: "Olympics Prediction Market",
                                    linkLabel: "Flare Olympics Prediction ↗",
                                    linkHref: "#",
                                    body: "is a prediction market that uses FDC to settle the prediction about the outcome of sporting games. This showcases how data from external APIs can be securely transmitted on-chain using FDC.",
                                },
                            ].map(({ title, linkLabel, linkHref, body }) => (
                                <div key={title} className="p-8 first:pl-0 last:pr-0">
                                    <div className="flex items-center gap-3 mb-4">
                                        <FDCLogo size={36} />
                                        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                                    </div>
                                    <p className="text-gray-500 leading-relaxed text-sm">
                                        <a href={linkHref} className="text-pink-700 hover:text-pink-900 font-medium">
                                            {linkLabel}
                                        </a>{" "}
                                        {body}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Verified data section */}
                        <h3 className="text-xl font-semibold text-gray-900 mb-10">
                            FDC brings verified data from other blockchains and the internet to Flare
                        </h3>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                            {[
                                {
                                    icon: (
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                                        </svg>
                                    ),
                                    title: "Secure",
                                    body: "Enshrined into the Flare blockchain, FDC inherits the economic security of the entire network.",
                                },
                                {
                                    icon: (
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <circle cx="12" cy="12" r="10"/>
                                            <path d="M9 12l2 2 4-4"/>
                                        </svg>
                                    ),
                                    title: "Reliable",
                                    body: "FDC verifies data from other blockchains and the internet enabling its use on Flare.",
                                },
                                {
                                    icon: (
                                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/>
                                            <path d="M8 6h8M7 8l4 8M17 8l-4 8"/>
                                        </svg>
                                    ),
                                    title: "Decentralized",
                                    body: "FDC is supported by around 100 independent data providers, making it resistant to manipulation.",
                                },
                            ].map(({ icon, title, body }) => (
                                <div key={title}>
                                    <div className="flex items-center gap-2 text-gray-700 font-semibold mb-3">
                                        <span className="text-gray-500">{icon}</span>
                                        {title}
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed">{body}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                </main>
            </div>

            {/* ── Bottom CTA band ── */}
            <section className="relative bg-[#f0efef] overflow-hidden py-16 flex items-center justify-center">
                {ctaBalls.map((b, i) => <Ball key={i} {...b} />)}
                <div className="relative z-10 flex items-center gap-4">
                    <a href="#" className="bg-pink-700 hover:bg-pink-800 text-white text-sm font-semibold px-8 py-3 rounded-lg transition-colors">
                        Integrate
                    </a>
                    <a href="#" className="border border-gray-300 hover:border-gray-500 bg-white text-gray-700 text-sm font-medium px-8 py-3 rounded-lg transition-colors">
                        Technical support
                    </a>
                </div>
            </section>
        </Layout>
    );
}