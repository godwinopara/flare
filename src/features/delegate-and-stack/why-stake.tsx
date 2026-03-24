export default function WhyStake() {
    return (
        <section id="why-stake" className="my-[72px]">
            <h2 className="mb-6 text-[2rem] leading-10">Why Stake</h2>
            <h3 className="text-2xl leading-[32.4px] mb-4">What is stake?</h3>
            <p className="mb-6 text-xl w-4/5 text-primary-gray">
                Flare is transitioning to a staking model in three phases. Now phase two has been
                reached, it is possible for anyone to delegate stake to validators on the network.
                This can be done using the Flare Portal or using the CLI for developers and more
                advanced users.
            </p>
            <p className="text-xl w-4/5 text-primary-gray">
                When a token holder delegates FLR to a Flare validator, their FLR are locked for a
                period of time. Participants choose how much stake to delegate and for how long
                their stake will be locked. The minimum stake that can be delegated is 50k FLR and
                the shortest staking period permitted is 14 days.
            </p>
        </section>
    );
}
