import { Button } from "@/components/ui/button";

export default function Subscribe() {
    return (
        <section className="bg-primary-gray3 mt-16 overflow-hidden">
            <div className="grid grid-cols-2 container-mx pt-24 pb-[5.5rem]">
                <div className="pl-10 pr-12">
                    <h2 className="text-[2rem] leading-11 mb-3">
                        Subscribe to the Flare Newsletter
                    </h2>
                    <p className="text-xl mb-6 text-primary-gray">
                        Join over 30,000 Flare community members. Sign up to the Flare newsletter
                        today to hear the latest on product releases, ecosystem announcements and
                        global events.
                    </p>

                    <Button className="p-5 text-base rounded-[10px] bg-primary-3 hover:bg-primary-2 cursor-pointer">
                        Subscribe
                    </Button>
                </div>
                <div className="relative">
                    <img
                        src="/images/fw5_join_bg.webp"
                        alt="design"
                        className="absolute -top-30 -right-30 h-auto w-full"
                    />
                </div>
            </div>
        </section>
    );
}
