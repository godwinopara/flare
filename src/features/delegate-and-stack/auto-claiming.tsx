import IFrame from "@/components/iframe";
import { GoArrowUpRight } from "react-icons/go";
import { Link } from "react-router";
import StepCard from "@/components/step-card";

export default function AutoClaiming() {
    return (
        <section id="setup-autoclaming">
            <h2 className="mb-6 text-[2rem] leading-10">
                Set up Autoclaiming for delegation rewards
            </h2>
            <p className="text-xl text-primary-gray w-4/5">
                If you use Bifrost Wallet, you can easily{" "}
                <Link to="/delegate-claim" className="text-primary-3 hover:text-primary-2">
                    {" "}
                    set up autoclaiming in the app <GoArrowUpRight className="inline-block" />{" "}
                </Link>{" "}
                . Click on "FLR" or "WFLR" in the wallet, click on the three dots at the top right
                and press "delegate", then tap "view more" in the rewards section and follow the
                prompts.
            </p>
            <br />
            <br />
            <p className="text-xl text-primary-gray w-4/5 mb-6">
                You can also set up autoclaiming using the Flare Portal, but this will require
                manually obtaining and inputting an executors’ Flare address. You can also use the{" "}
                <Link to="/delegate-claim" className="text-primary-3 hover:text-primary-2">
                    {" "}
                    Bifrost Wallet executor <GoArrowUpRight className="inline-block" />{" "}
                </Link>{" "}
                . Copy the Bifrost Claim Bot address and head to the Flare Portal.
            </p>

            <div className="my-10">
                <IFrame
                    src="https://www.youtube.com/embed/4XPh6xJLNMc"
                    title="How to Autoclaim FTSO Rewards &amp; FlareDrops Tutorial"
                />
            </div>
            <div className="grid grid-cols-2 gap-5 w-4/5">
                <StepCard step="Step 1" description="Go to the Flare Portal." />
                <StepCard step="Step 4" description="Click on the button to claim your rewards." />
                <StepCard
                    step="Step 2"
                    description={`Click "Connect to Wallet" and confirm that the address is yours. (Some wallets don’t connect automatically.)`}
                />
                <StepCard
                    step="Step 5"
                    description={`Select "Wrap reward" after claiming to compound future rewards and click the "Claim All Distribution" button. Then review and confirm the transaction.`}
                />

                <StepCard
                    step="Step 3"
                    description={`Your main account is open by default. You can also claim from your delegation account if you enabled one.`}
                />
            </div>
        </section>
    );
}
