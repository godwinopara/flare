import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import { Link } from "react-router";

interface IPreviousAndNextNavGuideCard {
    label: string;
    title: string;
    href: string;
}

export default function PreviousAndNextNavGuideCard({ label, title, href }: IPreviousAndNextNavGuideCard) {
    return (
        <Link
            to={href}
            className="bg-primary-4 p-5 lg:p-6 rounded-[10px] group flex-1"
        >
            <h6 className="text-xs font-bold leading-4 tracking-[1.2px] mb-2">
                {label === "prev" ? "PREVIOUS GUIDE" : "NEXT GUIDE"}
            </h6>
            {label === "prev" ? (
                <p className="inline-flex items-center gap-x-2 text-primary-1 text-lg lg:text-xl border-b-2 border-transparent group-hover:border-primary-1">
                    <GoArrowLeft />
                    {title}
                </p>
            ) : (
                <p className="inline-flex items-center gap-x-2 text-primary-1 text-lg lg:text-xl border-b-2 border-transparent group-hover:border-primary-1 sm:ml-auto">
                    {title} <GoArrowRight />
                </p>
            )}
        </Link>
    );
}