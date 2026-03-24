import HeroOne from "@/components/hero-one";
import RelatedNews from "@/components/related-news";
import PreviousAndNextNavGuideCard from "@/features/flaredrops/previous-next-guide";
import Layout from "@/layout/layout";
import { Link } from "react-router";

interface FeaturedPaper {
    id: number;
    title: string;
    date: string;
    href: string;
}

interface ResearchPaper {
    id: number;
    title: string;
    href: string;
    wide?: boolean;
}

const featured: FeaturedPaper[] = [
    { id: 1, title: "The Flare Data Connector", date: "14 JANUARY 2025", href: "#" },
    { id: 2, title: "FTSOv2: more data feeds and faster updates to the FTSO", date: "9 SEPTEMBER 2024", href: "#" },
    { id: 3, title: "Consensus learning: A novel decentralized ensemble learning paradigm", date: "9 SEPTEMBER 2024", href: "#" },
];

const allResearch: ResearchPaper[] = [
    { id: 1, title: "The Flare network and FLR token", href: "#" },
    { id: 2, title: "A hybrid post-quantum digital signature scheme for the EVM", href: "#" },
    { id: 3, title: "Flare Consensus Protocol", href: "#", wide: true },
    { id: 4, title: "Kraken exchange - FTSO price comparison", href: "#" },
    { id: 5, title: "STP.02 - Impact of secondary FTSO reward band", href: "#" },
];

const ArrowRight = () => <span className="inline-block ml-1">→</span>;

const FeaturedCard = ({ paper }: { paper: FeaturedPaper }) => (
    <Link
        to={paper.href}
        className="group relative flex flex-col justify-between bg-pink-50 rounded-2xl overflow-hidden p-6 min-h-[220px] lg:min-h-[260px] hover:bg-pink-100 transition-colors"
    >
        <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-60 pointer-events-none select-none overflow-hidden">
            <svg viewBox="0 0 200 260" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {[...Array(18)].map((_, i) => (
                    <ellipse
                        key={i}
                        cx={100 + Math.sin(i * 0.7) * 60}
                        cy={30 + i * 14}
                        rx={18 + Math.cos(i) * 10}
                        ry={4 + Math.sin(i * 0.5) * 3}
                        fill="none"
                        stroke={i % 3 === 0 ? "#be185d" : "#f9a8d4"}
                        strokeWidth={i % 4 === 0 ? 1.5 : 0.7}
                        opacity={0.5 + Math.sin(i) * 0.3}
                        transform={`rotate(${i * 8}, 100, ${30 + i * 14})`}
                    />
                ))}
            </svg>
        </div>
        <p className="text-pink-800 font-semibold text-sm lg:text-base leading-snug relative z-10 max-w-[55%]">
            {paper.title} <ArrowRight />
        </p>
        <p className="text-gray-400 text-xs tracking-widest font-medium relative z-10">
            {paper.date}
        </p>
    </Link>
);

const ResearchCard = ({ paper, className = "" }: { paper: ResearchPaper; className?: string }) => (
    <Link
        to={paper.href}
        className={`group flex items-start bg-pink-50 rounded-2xl p-5 lg:p-7 min-h-[120px] lg:min-h-[140px] hover:bg-pink-100 transition-colors ${className}`}
    >
        <p className="text-pink-800 font-semibold text-sm lg:text-base leading-snug">
            {paper.title} <ArrowRight />
        </p>
    </Link>
);

export default function Whitepapers() {
    const row1 = allResearch.filter((p) => [1, 2].includes(p.id));
    const row2 = allResearch.filter((p) => p.wide);
    const row3 = allResearch.filter((p) => [4, 5].includes(p.id));

    return (
        <Layout>
            {/* ── Hero ── */}
            <HeroOne
                sub_title="Whitepapers"
                title="Whitepapers, research, and analytics for deep technology insights."
                btn_text="Delegate or stake via the Flare Portal"
                img="/images/whitepapers.webp"
            />

            {/* ── Featured ── */}
            <section className="bg-white py-10 lg:py-16 px-4 sm:px-8 lg:px-16">
                <h2 className="text-2xl lg:text-3xl font-semibold text-gray-900 text-center mb-8 lg:mb-10">
                    Featured
                </h2>
                {/* 1 col → 2 col (sm) → 3 col (lg) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 max-w-6xl mx-auto">
                    {featured.map((paper) => (
                        <FeaturedCard key={paper.id} paper={paper} />
                    ))}
                </div>
            </section>

            {/* ── All research ── */}
            <section className="bg-white py-10 lg:py-16 px-4 sm:px-8 lg:px-16 pb-16 lg:pb-24">
                <h2 className="text-2xl lg:text-3xl font-semibold text-gray-900 text-center mb-8 lg:mb-10">
                    All research
                </h2>

                <div className="max-w-6xl mx-auto space-y-4 lg:space-y-5">
                    {/* Row 1: 1 col (mobile) → 2 col (lg) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
                        {row1.map((p) => (
                            <ResearchCard key={p.id} paper={p} />
                        ))}
                    </div>

                    {/* Row 2: full width (mobile) → centered wide card (lg) */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr_1fr] gap-4 lg:gap-5">
                        <div className="hidden lg:block" />
                        {row2.map((p) => (
                            <ResearchCard key={p.id} paper={p} />
                        ))}
                        <div className="hidden lg:block" />
                    </div>

                    {/* Row 3: 1 col (mobile) → 2 col (lg) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
                        {row3.map((p) => (
                            <ResearchCard key={p.id} paper={p} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Prev / Next ── */}
            <section className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 container-mx mb-16">
                <PreviousAndNextNavGuideCard href="/vote" title="Vote" label="prev" />
                <PreviousAndNextNavGuideCard href="/delegate-and-stake" title="Delegate and Stake" label="next" />
            </section>

            <RelatedNews />
        </Layout>
    );
}