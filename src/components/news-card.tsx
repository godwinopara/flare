import { Link } from "react-router";

interface INewsCard {
    img: string;
    href: string;
    newsTitle: string;
    date: string;
}

export default function NewsCard({ img, href, newsTitle, date }: INewsCard) {
    return (
        <Link to={href} className="group">
            <div className="mb-5">
                <img src={img} alt="" />
            </div>
            <p className="text-2xl leading-[32.4px] mb-3 tracking-[0.96px] group-hover:text-primary-2">
                {newsTitle}
            </p>
            <div className="flex items-center gap-x-4">
                <div className="py-1.5 px-3 border border-primary-gray4 rounded-[10px]">
                    <span className="text-primary-1 flex items-center justify-center leading-[16.2px] text-xs tracking-[1.2px] font-bold">
                        FLARE UPDATES
                    </span>
                </div>
                <time className="text-primary-gray font-bold leading-[18.9px] tracking-[1.4px] text-sm">
                    {date}
                </time>
            </div>
        </Link>
    );
}
