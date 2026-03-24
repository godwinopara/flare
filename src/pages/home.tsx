import Partners from "@/features/home/partners";
import Layout from "../layout/layout";
import Hero from "@/features/home/hero";
import Features from "@/features/home/features";
import FeaturedNews from "@/features/home/feature-news";
import Stats from "@/features/home/stats";
import BuildFlare from "@/features/home/build-flare";
import Participant from "@/features/home/participant";
import ParticipantCard from "@/features/home/participant-cards";
import Community from "@/features/home/community";
import Subscribe from "@/features/home/subscribe";

export default function HomePage() {
    return (
        <Layout>
            <Hero />
            <Partners />
            <Features />
            <FeaturedNews />
            <Stats />
            <BuildFlare />
            <Participant />
            <ParticipantCard />
            <Community />
            <Subscribe />
        </Layout>
    );
}
