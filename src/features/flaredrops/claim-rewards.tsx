export default function ClaimRewards() {
    return (
        <section id="claim-rewards" className="p-4">
            <h2 className="mb-6 text-[2rem] leading-10">Claim Rewards</h2>
            <p className="text-xl text-primary-gray max-w-[887px] mb-6">
                You can claim Flare in the Flare Portal or in the Block Explorer. In the Flare
                Portal, when you connect to your account your claimable awards are displayed. Just
                click the claim button and complete the transaction.
            </p>

            <iframe
                width="803"
                height="452"
                src="https://www.youtube.com/embed/Zv_voETkG08"
                title="How to Wrap, Delegate and Claim FLR | Tutorial"
                style={{ border: "none" }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
            ></iframe>
        </section>
    );
}
