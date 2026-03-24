export default function RewardWithFlare() {
    return (
        <section id="rewards-with-flare" className="p-4">
            <h2 className="mb-6 text-[2rem] leading-10">Rewards with Flare</h2>
            <p className="text-xl text-primary-gray w-[80%]">
                Actively participate in securing and growing Flare while simultaneously earning
                rewards. Compound your rewards by delegating or staking FLR.
            </p>
            <div className="flex items-center justify-between gap-x-8 my-[72px]">
                <div className="w-[40%]">
                    <h2 className="mb-6 text-[2rem] leading-10">FlareDrops</h2>
                    <p className="text-xl text-primary-gray mb-6">
                        36 monthly FlareDrops totaling 24.2 billion FLR can be claimed by community
                        members who have wrapped their FLR or staked to a Flare validator.
                    </p>
                    <p className="text-xl text-primary-gray">
                        Every 30 days, approximately 670 million FLR are divided among network
                        participants based on their combined wrapped FLR (WFLR) and staked FLR.
                        FlareDrops need to be claimed within 67 days, after which any remaining FLR
                        is burnt.
                    </p>
                </div>
                <div className="w-[52%]">
                    <img src="/images/CommunityRewardsAllocation.webp" alt="" />
                </div>
            </div>
            <div>
                <h2 className="mb-4 text-2xl leading-10">FlareDrops Dates</h2>
                <img src="/images/flaredropdates.png" alt="" className="" />
            </div>
            <div className="my-10">
                <h2 className="mb-2 text-2xl leading-10">Criteria</h2>
                <div className="flex items-center justify-between">
                    <ol className="w-[55%] ml-7 list-decimal text-xl text-primary-gray">
                        <li>
                            FlareDrops allocations each month are based on the combined total of
                            WFLR held and FLR staked on the P-Chain.
                        </li>
                        <li>
                            Three random blocks are chosen during the 23 days prior to claim day to
                            calculate the average holdings of all wallets. This period is called the
                            “holdings calculation period”.
                        </li>
                        <li>
                            The number of FlareDrops tokens that a wallet can claim in any month is
                            based on its relative share of all WFLR and staked FLR in circulation.
                        </li>
                        <li>
                            No Flare related entity, employee or founder may use their token
                            allocation to claim a portion of the FlareDrops.
                        </li>
                    </ol>
                    <div className="w-[35%]">
                        <img src="/images/awards.webp" alt="" />
                    </div>
                </div>
            </div>
        </section>
    );
}
