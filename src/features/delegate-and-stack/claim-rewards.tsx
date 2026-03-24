import { GoArrowUpRight } from "react-icons/go";
import { Link } from "react-router";
import StepCard from "@/components/step-card";

export default function ClaimRewards() {
    return (
        <section id="claim-rewards">
            <h2 className="mb-6 text-[2rem] leading-10">Claim Rewards</h2>
            <p className="text-xl text-primary-gray w-4/5 mb-6">
                You can claim FLR via the
                <Link to="/portal" className="text-primary-3 hover:text-primary-2">
                    {" "}
                    Flare Portal <GoArrowUpRight className="inline-block" />{" "}
                </Link>
                or in the Block Explorer. In the Flare Portal, when you connect to your account your
                claimable awards are displayed on a button. Just click and complete the transaction.
            </p>
            <div className="grid grid-cols-2 gap-5 w-4/5">
                <StepCard step="Step 1" description="Go to the Flare Portal." />
                <StepCard step="Step 4" description="Click on the button to claim your rewards." />
                <StepCard
                    step="Step 2"
                    description={`Click "Connect to Wallet" and confirm that the address is yours. Some wallets don’t connect automatically.`}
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
