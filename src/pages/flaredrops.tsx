import FlarePortalBanner from "@/components/flareportal-banner";
import HeroOne from "@/components/hero-one";
import PageWithSidebar from "@/components/page-with-sidebar";
import RelatedNews from "@/components/related-news";
import AutoClaiming from "@/features/flaredrops/auto-claiming";
import ClaimRewards from "@/features/flaredrops/claim-rewards";
import HowItWorks from "@/features/flaredrops/how-it-works";
import PreviousAndNextNavGuideCard from "@/features/flaredrops/previous-next-guide";
import RewardWithFlare from "@/features/flaredrops/reward-with-flare";
import Layout from "@/layout/layout";
import { useState } from "react";

export default function FlareDrops() {
    const [activeLink, setActiveLink] = useState("rewards-with-flare");

    const sidebarLinks = [
        { id: "rewards-with-flare", label: "Rewards with Flare" },
        { id: "how-it-works", label: "How it works" },
        { id: "claim-rewards", label: "Claim rewards" },
        { id: "setup-autoclaming", label: "Set up autoclaming" },
    ];

    return (
        <Layout>
            <HeroOne
                sub_title="Get FlareDrops"
                title="Hold wrapped FLR to earn monthly rewards."
                btn_text="Claim rewards on Flare Portal"
                img="/images/flaredrop_4x.webp"
            />
            <section>
                <PageWithSidebar
                    activeLink={activeLink}
                    onClick={setActiveLink}
                    sidebarLinks={sidebarLinks}
                >
                    <RewardWithFlare />
                    <HowItWorks />
                    <ClaimRewards />
                    <AutoClaiming />
                </PageWithSidebar>
                <FlarePortalBanner
                    btnText="Claim rewards on Flare Portal"
                    img="/images/flaredrop_4x.webp"
                />
                <section className="flex justify-between items-center container-mx">
                    <PreviousAndNextNavGuideCard
                        href="/delegate"
                        title="Delegate and Stake"
                        label="prev"
                    />
                    <PreviousAndNextNavGuideCard href="/wallet" title="Wallet" label="next" />
                </section>
                <RelatedNews />
            </section>
        </Layout>
    );
}
