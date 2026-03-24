import { useState } from "react";
import { RefreshCw, HelpCircle, ChevronLeft, ChevronRight } from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────────
type Status = "Accepted" | "Rejected" | "Active";

interface Proposal {
    id: number;
    title: string;
    status: Status;
    highlighted?: boolean;
}

// ── Static data ────────────────────────────────────────────────────────────
const proposals: Proposal[] = [
    { id: 15, title: "FIP-15: Introduce Process to Delist FTSO Feeds", status: "Accepted" },
    { id: 14, title: "FIP-14: Add Support for FDC Web2 Attestations", status: "Accepted" },
    { id: 13, title: "FIP-13: Add Custom Feeds to FTSO", status: "Accepted" },
    { id: 12, title: "FIP-12: Add Support for the Flare Data Connector", status: "Accepted" },
    { id: 11, title: "FIP-11: Optimize Rewarding Structure and Adjust Protocol Parameters", status: "Accepted", highlighted: true },
    { id: 10, title: "FIP-10: Add an Incentive Structure for Participating in All Protocols", status: "Accepted" },
    { id: 9,  title: "FIP-9: Introduce FLR Protocol Emissions", status: "Accepted" },
    { id: 8,  title: "FIP-8: Introduce FLR Protocol Emissions Extended", status: "Accepted" },
    { id: 7,  title: "FIP-7: Add Support for FTSO Fast Updates", status: "Accepted" },
    { id: 6,  title: "FIP-6: Add Support for the Flare Systems Protocol and FTSO Scaling", status: "Accepted" },
    { id: 5,  title: "FIP-5: Update Services, Limits, and Rewards Required for Staking", status: "Accepted" },
    { id: 4,  title: "FIP-4: Update FTSO price pairs", status: "Accepted" },
    { id: 3,  title: "FIP-3: Add a secondary band to FTSO reward calculation", status: "Accepted" },
    { id: 2,  title: "FIP-2: Add an FTSO Management Group", status: "Accepted", highlighted: true },
    { id: 1,  title: "FIP-1: Widen FLR distribution and reduce inflation", status: "Accepted" },
];

const PAGE_SIZE = 15;

// ── Sub-components ─────────────────────────────────────────────────────────
const FlareIcon = ({ size = 44 }: { size?: number }) => (
    <span
        className="rounded-full bg-pink-600 flex items-center justify-center text-white font-bold flex-shrink-0"
        style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
        F
    </span>
);

const StatusBadge = ({ status }: { status: Status }) => {
    const base = "text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap";
    const styles: Record<Status, string> = {
        Accepted: "bg-gray-900 text-white",
        Rejected: "bg-red-600 text-white",
        Active:   "bg-green-600 text-white",
    };
    return <span className={`${base} ${styles[status]}`}>{status}</span>;
};

const ProposalRow = ({ proposal }: { proposal: Proposal }) => (
    <div
        className={`flex items-center gap-4 px-5 py-4 rounded-2xl border border-gray-200 cursor-pointer transition-colors hover:bg-gray-50 ${
            proposal.highlighted ? "bg-gray-100" : "bg-white"
        }`}
    >
        <FlareIcon size={44} />
        <span className="flex-1 text-sm font-semibold text-gray-900">
            {proposal.title}
        </span>
        <StatusBadge status={proposal.status} />
    </div>
);

// ── Page ───────────────────────────────────────────────────────────────────
export default function Voting() {
    const [page, setPage] = useState(1);
    const totalPages = Math.ceil(proposals.length / PAGE_SIZE);
    const paginated = proposals.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
        <section className="flex justify-center pt-12 px-6 pb-16">
            <div className="w-full max-w-4xl space-y-10">

                {/* ── Header ── */}
                <div className="space-y-5">
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-bold text-gray-900">
                            Governance Proposals
                        </h1>
                        <button className="flex items-center gap-1.5 bg-gray-900 text-white text-xs font-medium px-3 py-1.5 rounded-full hover:bg-gray-700 transition-colors">
                            Help <HelpCircle size={13} />
                        </button>
                    </div>

                    {/* Info card */}
                    <div className="bg-gray-900 rounded-2xl px-8 py-7 flex gap-8 items-center">
                        {/* Left: description */}
                        <div className="flex-1 text-gray-300 text-sm leading-relaxed space-y-4">
                            <p>
                                By owning Wrapped Flare tokens (WFLR) you also get the right to
                                vote on issues that govern the development and operations of the
                                Flare network. For every token you own you get one vote but note
                                that you should wrap your tokens before proposals get published.
                                See the{" "}
                                
                               <a href="#"
                                    className="text-red-400 underline underline-offset-2 hover:text-red-300 transition-colors"
                                >
                                    help section for details
                                </a>
                                .
                            </p>
                            <p>
                                <span className="font-bold text-white">Power users:</span>{" "}
                                Your votes can also be transferred to another address or received
                                from others.
                            </p>
                        </div>

                        {/* Right: wallet CTA */}
                        <div className="flex-shrink-0 text-center">
                            <p className="text-white font-bold text-lg leading-snug max-w-[200px]">
                                Connect your wallet to see your current votes
                            </p>
                        </div>
                    </div>
                </div>

                {/* ── Proposals list ── */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <h2 className="text-xl font-bold text-gray-900">List of proposals</h2>
                        <button className="text-gray-400 hover:text-gray-600 transition-colors">
                            <RefreshCw size={16} />
                        </button>
                    </div>

                    <div className="space-y-3">
                        {paginated.map((proposal) => (
                            <ProposalRow key={proposal.id} proposal={proposal} />
                        ))}
                    </div>

                    {/* ── Pagination ── */}
                    {totalPages > 1 && (
                        <div className="flex items-center justify-center gap-2 pt-4">
                            <button
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:bg-gray-100 disabled:opacity-30 transition-colors"
                            >
                                <ChevronLeft size={16} />
                            </button>

                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                                <button
                                    key={p}
                                    onClick={() => setPage(p)}
                                    className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-medium transition-colors ${
                                        p === page
                                            ? "bg-gray-900 text-white"
                                            : "border border-gray-200 text-gray-700 hover:bg-gray-100"
                                    }`}
                                >
                                    {p}
                                </button>
                            ))}

                            <button
                                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:bg-gray-100 disabled:opacity-30 transition-colors"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}