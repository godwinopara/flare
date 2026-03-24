import SubNavHeading from "./subnav-heading";
import SubNavLink from "./subnav-link";

export default function Network() {
    return (
        <div className="text-black">
            <div className="p-[3.75rem]">
                <SubNavHeading text="Web Resources" />
                <SubNavLink text="Flarescan" href="flarescan" icon />
                <SubNavLink text="Flare Block Explorer" href="flarescan" icon />
                <SubNavLink text="Flare System" href="flarescan" icon />
            </div>
            <div className="px-8 rounded-lg">
                <div className="bg-[#f6f6f6] p-10">
                    <SubNavHeading text="Dev Hub" />
                    <SubNavLink text="Network Configuration" href="flarescan" />
                    <SubNavLink text="Run an RPC Node" href="flarescan" />
                    <SubNavLink text="Flare System" href="flarescan" />
                </div>
            </div>
        </div>
    );
}
