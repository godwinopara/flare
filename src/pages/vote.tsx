import FlarePortalBanner from "@/components/flareportal-banner";
import HeroOne from "@/components/hero-one";
import IFrame from "@/components/iframe";
import PageWithSidebar from "@/components/page-with-sidebar";
import RelatedNews from "@/components/related-news";
import StepCard from "@/components/step-card";
import PreviousAndNextNavGuideCard from "@/features/flaredrops/previous-next-guide";
import WhyVoteCard from "@/features/vote/why-vote-card";
import Layout from "@/layout/layout";
import { useState } from "react";
import { GoArrowUpRight } from "react-icons/go";
import { Link } from "react-router";

export default function Vote() {
    const [activeLink, setActiveLink] = useState("rewards-with-flare");

    const sidebarLinks = [
        { id: "why-vote", label: "Why vote" },
        { id: "how-to-vote", label: "How to vote" },
    ];
    return (
        <Layout>
            <HeroOne
                sub_title="Vote"
                title="Onchain governance to secure and grow the network."
                btn_text="Vote on Flare Portal"
                img="/images/Vote_Hero.webp"
            />
            <PageWithSidebar
                activeLink={activeLink}
                onClick={setActiveLink}
                sidebarLinks={sidebarLinks}
            >
                <section id="why-vote">
                    <h2 className="mb-6 text-[2rem] leading-[43.2px]">Why Vote</h2>
                    <p className="text-[2rem] leading-normal text-primary-gray w-[70%]">
                        Influence key decisions that will impact Flare’s development, security, and
                        utility by participating in Flare governance votes.
                    </p>
                    <div className="grid lg:w-[90%] lg:grid-cols-2 my-[72px]">
                        <WhyVoteCard
                            img="/images/Person in circle.svg"
                            title="Let your voice be heard"
                            description="After reading a governance proposal, vote for  changes you believe will benefit Flare the most. For example, to pass a Flare Improvement Proposal (FIP), it requires more than 50% of the votes, subject to any additional governance rules"
                        />
                        <WhyVoteCard
                            img="/images/Up and down arrows.svg"
                            title="Put your vote power to work"
                            description="Your voting power depends on the number of wrapped FLR (WFLR) you hold (1 WFLR = 1 vote). Use WFLR to support Flare’s growth and success."
                        />
                        <WhyVoteCard
                            img="/images/Hands holding squares and circles.svg"
                            title="Support useful testing"
                            description="Flare Foundation may suggest Songbird Testing Proposals (STPs) before suggesting a FIP. STPs voting is rejection-based (won’t be stopped unless more than 50% vote against it) to get testing started as quickly as possible."
                        />
                        <WhyVoteCard
                            img="/images/interconnected network.webp"
                            title="Support decentralization"
                            description="Voting helps to decentralize Flare and protect the network against malicious actors. The more participants, the stronger and more secure the network becomes."
                        />
                    </div>
                </section>
                <section>
                    <h2 className="mb-6 text-[2rem] leading-[43.2px]">How to vote</h2>
                    <p className="mb-6 text-2xl w-[80%] leading-normal text-primary-gray">
                        To vote, connect your wallet on the
                        <Link to="/portal" className="text-primary-3 hover:text-primary-2">
                            {" "}
                            Flare Portal <GoArrowUpRight className="inline-block" />.{" "}
                        </Link>
                        Follow these simple steps to get started.
                    </p>

                    <IFrame
                        src="https://www.youtube.com/embed/fEDZ2pwfk1E"
                        title="How to vote | Tutorial"
                    />
                    <div className="grid grid-cols-2 gap-5 w-4/5 mt-7">
                        <StepCard
                            step="Step 1"
                            description="To vote on governance proposals, you first need wrapped FLR (WFLR. To do this, first visit the Flare Portal and connect your wallet."
                        />
                        <StepCard
                            step="Step 4"
                            description="Go to the 'Governance Proposals' tab. You should see a 'List of proposals'"
                        />
                        <StepCard
                            step="Step 2"
                            description="Click 'Account' tab to locate your FLR balance."
                        />
                        <StepCard
                            step="Step 5"
                            description="Select a proposal set as 'Active' which indicates that voting is still open. "
                        />

                        <StepCard
                            step="Step 3"
                            description="Click 'Wrap' then sign the transaction."
                        />
                        <StepCard
                            step="Step 6"
                            description="Vote. Note: the number of votes = the number of WFLR you held during a random snapshot taken a few days before a proposal is created."
                        />
                    </div>
                </section>
            </PageWithSidebar>
            <FlarePortalBanner btnText="Vote on Flare Portal" img="/images/Vote_Hero.webp" />
            <section className="flex justify-between items-center container-mx">
                <PreviousAndNextNavGuideCard href="/wallet" title="Wallet" label="prev" />
                <PreviousAndNextNavGuideCard
                    href="/delegate"
                    title="Delegate and Stake"
                    label="next"
                />
            </section>
            <RelatedNews />
        </Layout>
    );
}
