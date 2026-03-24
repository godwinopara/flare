import { Button } from "@/components/ui/button";

export default function BuildFlareText() {
    return (
        <div className="px-10">
            <h2 className="text-[2.5rem] leading-11 mb-3">Build on Flare</h2>
            <p className="w-[85%] text-xl mb-8 text-primary-gray">
                Leverage Flare’s full-stack data solutions in your decentralized application.
            </p>
            <div className="flex items-center gap-x-5">
                <Button className="p-6 text-base rounded-[10px] bg-primary-3 hover:bg-primary-2 cursor-pointer">
                    Developer Resources
                </Button>
                <Button className="p-6 text-base rounded-[10px] cursor-pointer bg-primary-gray2 border text-dark-1 hover:bg-[#d1d1d1] border-[#d1d1d1]">
                    Learn About Flare
                </Button>
            </div>
        </div>
    );
}
