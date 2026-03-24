import IFrame from "@/components/iframe";

export default function HowToStake() {
    return (
        <section id="how-to-stake">
            <h2 className="text-2xl leading-[32.4px] mb-4">How to Stake</h2>
            <div className="my-10">
                <IFrame
                    src="https://www.youtube.com/embed/hWrj4k56me0"
                    title="How to stake to Flare Validators | Tutorial"
                />
            </div>
        </section>
    );
}
