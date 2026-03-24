import { GoArrowRight } from "react-icons/go";
import { Link } from "react-router";
import NewsCard from "./news-card";

export default function RelatedNews() {
    return (
        <section className="mt-10 lg:mt-14 container-mx pb-16 lg:pb-24">
            <div className="flex items-center justify-between mb-6 lg:mb-8">
                <h5 className="text-xl lg:text-[1.75rem] leading-tight lg:leading-[37.8px]">
                    Related News
                </h5>
                <Link
                    to="/news"
                    className="flex items-center text-primary-3 text-base lg:text-xl gap-x-1 hover:text-primary-2"
                >
                    <span>View All Flare News</span>
                    <GoArrowRight />
                </Link>
            </div>
            {/* 1 col → 2 col (sm) → 3 col (lg) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8">
                <NewsCard
                    href="#"
                    newsTitle="FAssets v1.1 Launches on Songbird – Unlocking Scalable FXRP Minting"
                    img="/images/new1.png"
                    date="MAY 14, 2025"
                />
                <NewsCard
                    href="#"
                    newsTitle="New DeFi milestones for Flare protocols"
                    img="/images/new2.png"
                    date="MAY 12, 2025"
                />
                <NewsCard
                    href="#"
                    newsTitle="Flare's USD₮0 now available on Kraken"
                    img="/images/new3.png"
                    date="MAY 5, 2025"
                />
            </div>
        </section>
    );
}