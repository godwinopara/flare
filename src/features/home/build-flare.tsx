import BuildFlareTabs from "./build-flare-tabs";
import BuildFlareText from "./build-flare-text";

export default function BuildFlare() {
    return (
        <section className="my-20 container-mx grid grid-cols-2 items-center py-5 pl-4 gap-x-6 bg-primary-gray2 rounded-[10px]">
            <BuildFlareText />
            <BuildFlareTabs />
        </section>
    );
}
