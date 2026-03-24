import { Link } from "react-router";

export default function AutoClaiming() {
    return (
        <section id="setup-autoclaming" className="p-4">
            <h2 className="mb-2 text-2xl leading-10">Setup Auto-Claiming</h2>

            <p className="text-xl text-primary-gray max-w-[887px] mb-6">
                If you use Bifrost Wallet, you can easily{" "}
                <Link to="#">set up autoclaiming in the app</Link> . Click on "FLR" or "WFLR" in the
                wallet, click on the three dots at the top right and press "delegate", then tap
                "view more" in the rewards section and follow the prompts.
            </p>
            <p className="text-xl text-primary-gray max-w-[887px] mb-8">
                You can also set up autoclaiming using the Flare Portal, but this will require
                manually obtaining and inputting an executors’ Flare address. You can also use the
                Bifrost Wallet executor. Copy the Bifrost Claim Bot address and head to the Flare
                Portal.
            </p>
            <div>
                <iframe
                    width="803"
                    height="452"
                    src="https://www.youtube.com/embed/4XPh6xJLNMc"
                    title="How to Autoclaim FTSO Rewards &amp; FlareDrops Tutorial"
                    style={{ border: "none" }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                ></iframe>
            </div>
        </section>
    );
}
