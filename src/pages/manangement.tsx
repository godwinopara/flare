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

// ── Static data (3 pages × 10 items) ──────────────────────────────────────
const proposals: Proposal[] = [
    { id: 1,  title: "JOULE/USD feed delisting",                                        status: "Accepted" },
    { id: 2,  title: "Add stXRP Custom Feed to FTSO",                                   status: "Accepted" },
    { id: 3,  title: "FTSO anchor feeds (FTSO scaling) PCT bands adjustments",          status: "Accepted" },
    { id: 4,  title: "SolidiFi Nexus (Collusion)",                                      status: "Accepted" },
    { id: 5,  title: "FTSO UK (Collusion)",                                             status: "Accepted" },
    { id: 6,  title: "SolidiFi Nexus (Collusion)",                                      status: "Rejected" },
    { id: 7,  title: "FTSO UK (Collusion)",                                             status: "Rejected" },
    { id: 8,  title: "Add new feed",                                                    status: "Accepted" },
    { id: 9,  title: "FTSO anchor feeds (FTSO scaling) PCT bands adjustments",          status: "Accepted" },
    { id: 10, title: "FSP: Grace period increase for signature deposition",             status: "Accepted" },
    { id: 11, title: "Redistribution of unearned rewards",                             status: "Accepted" },
    { id: 12, title: "Add new feed",                                                    status: "Accepted" },
    { id: 13, title: "Add new feeds",                                                   status: "Accepted", highlighted: true },
    { id: 14, title: "Block-latency parameter changes",                                 status: "Accepted" },
    { id: 15, title: "Add new feeds",                                                   status: "Accepted" },
    { id: 16, title: "Block-latency parameter changes",                                 status: "Accepted" },
    { id: 17, title: "Add new feeds",                                                   status: "Accepted" },
    { id: 18, title: "Flare Ocean (Collusion)",                                         status: "Accepted" },
];

const PAGE_SIZE = 7;

// ── Sub-components ─────────────────────────────────────────────────────────
const FlareIcon = () => (
    <span className="w-11 h-11 rounded-full bg-pink-600 flex items-center justify-center text-white font-bold text-base flex-shrink-0">
        F
    </span>
);

const StatusBadge = ({ status }: { status: Status }) => {
    const base = "text-xs font-medium px-3 py-1.5 rounded-full whitespace-nowrap";
    const styles: Record<Status, string> = {
        Accepted: "bg-gray-900 text-white",
        Rejected: "bg-gray-900 text-white",  // matches screenshot — same dark pill, different label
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
        <FlareIcon />
        <span className="flex-1 text-sm font-semibold text-gray-900">
            {proposal.title}
        </span>
        <StatusBadge status={proposal.status} />
    </div>
);

// ── Page ───────────────────────────────────────────────────────────────────
export default function Management() {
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
                            Management Group Proposals
                        </h1>
                        <button className="flex items-center gap-1.5 bg-gray-900 text-white text-xs font-medium px-3 py-1.5 rounded-full hover:bg-gray-700 transition-colors">
                            Help <HelpCircle size={13} />
                        </button>
                    </div>

                    {/* Info card */}
                    <div className="bg-gray-900 rounded-2xl px-8 py-7 flex gap-8 items-center">
                        {/* Left: description */}
                        <div className="flex-1 text-gray-300 text-sm leading-relaxed">
                            <p>
                                Management Group was created as a result of governance proposals
                                FIP.02 and STP.03 to report possible infractions by FTSO data
                                providers as well as to confirm changes to the FTSO protocol that
                                need the group's approval. The group consists of upstanding FTSO
                                data providers that actively submit data and perform their duties
                                in the management group. See the{" "}
                                
                                <a    href="#"
                                    className="text-red-400 underline underline-offset-2 hover:text-red-300 transition-colors"
                                >
                                    help section for details
                                </a>
                                .
                            </p>
                        </div>

                        {/* Right: wallet CTA */}
                        <div className="flex-shrink-0 text-center">
                            <p className="text-white font-bold text-lg leading-snug max-w-[200px]">
                                Connect your wallet to see your current status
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