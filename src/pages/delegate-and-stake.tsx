import FlarePortalBanner from "@/components/flareportal-banner";
import HeroOne from "@/components/hero-one";
import PageWithSidebar from "@/components/page-with-sidebar";
import RelatedNews from "@/components/related-news";
import AutoClaiming from "@/features/delegate-and-stack/auto-claiming";
import ClaimRewards from "@/features/delegate-and-stack/claim-rewards";
import Delegate from "@/features/delegate-and-stack/delegate";
import HowToDelegate from "@/features/delegate-and-stack/how-to-delegate";
import HowToStake from "@/features/delegate-and-stack/how-to-stake";
import WhyDelegate from "@/features/delegate-and-stack/why-delegate";
import WhyStake from "@/features/delegate-and-stack/why-stake";
import PreviousAndNextNavGuideCard from "@/features/flaredrops/previous-next-guide";
import Layout from "@/layout/layout";
import { useState } from "react";

export default function DelegateAndStake() {
    const [activeLink, setActiveLink] = useState("delegate-and-stake");

    const sidebarLinks = [
        { id: "delegate-and-stake", label: "Delegate vs Stake" },
        { id: "why-delegate", label: "Why Delegate?" },
        { id: "how-to-delegate", label: "How to Delegate" },
        { id: "why-stake", label: "Why Stake?" },
        { id: "how-to-stake", label: "How to Stake" },
        { id: "claim-rewards", label: "Claim Rewards" },
        { id: "setup-autoclaming", label: "Set up Autoclaiming" },
    ];
    return (
        <Layout>
            <HeroOne
                sub_title="Delegate & Stake"
                title="Boost your rewards by delegating or staking FLR."
                btn_text="Delegate or stake via the Flare Portal"
                img="/images/dandstake.webp"
            />
            <PageWithSidebar
                activeLink={activeLink}
                onClick={setActiveLink}
                sidebarLinks={sidebarLinks}
            >
                <Delegate />
                <WhyDelegate />
                <HowToDelegate />
                <WhyStake />
                <HowToStake />
                <ClaimRewards />
                <AutoClaiming />
            </PageWithSidebar>
            <FlarePortalBanner
                btnText="Stake or Delegate on Flare Portal"
                img="/images/dandstake.webp"
            />
            <section className="flex justify-between items-center container-mx">
                <PreviousAndNextNavGuideCard href="/reward" title="Rewards" label="prev" />
                <PreviousAndNextNavGuideCard href="/vote" title="Vote" label="next" />
            </section>
            <RelatedNews />
        </Layout>
    );
}
