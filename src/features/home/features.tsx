import FeatureCard from "./feature-card";
import FeaturesTitle from "./feature-title";
import FeatureCard2 from "./featureCard2";

export default function Features() {
    return (
        <section className="container-mx pt-5 my-20">
            <div>
                <div className="flex items-center justify-center text-center w-full py-12">
                    <img src="/images/Flare.svg" alt="" className="w-[3.5%]" />
                </div>
                <div className="flex justify-between relative">
                    <div className="w-[33%] z-50">
                        <FeaturesTitle title="Foundational Technology" />
                        <div>
                            <FeatureCard
                                title="Enshrined Data Protocols"
                                desc="Flare’s protocols are integrated into the blockchain's core, and
                                    inherit the economic security of the entire network"
                            />
                            <FeatureCard
                                title="Ethereum Virtual Machine"
                                desc="Flare is EVM compatible with out-of-the-box support for all your
                                    favorite tooling"
                            />
                            <FeatureCard
                                title="Flare Stake"
                                desc="Flare uses a proof-of-stake (PoS) mechanism to ensure a
                                    significant and consistent level of economic security"
                            />
                        </div>
                    </div>
                    <div className="w-[70%] relative">
                        <video
                            className="absolute inset-0 scale-110 object-center object-cover"
                            autoPlay
                            muted
                            playsInline
                            loop
                        >
                            <source src="/videos/city_ori.mp4" type="video/mp4" />
                        </video>
                    </div>
                    <div className="w-[32%] z-50">
                        <div className="mb-8">
                            <FeaturesTitle title="New Use Cases" />
                            <div>
                                <FeatureCard2
                                    title="FAssets"
                                    description="Verifiable economic security enabling DeFi for BTC, XRP and DOGE on Flare"
                                    img="/images/FAssets (1).svg"
                                />
                            </div>
                        </div>
                        <div>
                            <FeaturesTitle title="Enshrined data protocols" />
                            <FeatureCard2
                                title="FDC"
                                description="Verifiable, tamper-proof Web2 & Web3 data for real-world
                                        applications on Flare"
                                img="/images/FDC-1.svg"
                            />
                            <FeatureCard2
                                title="FTSO"
                                description="High-integrity, block latency data feeds for DeFi on Flare"
                                img="/images/FTSO (1).svg"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
