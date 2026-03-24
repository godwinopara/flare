import SubNavHeading from "./subnav-heading";
import SubNavLink from "./subnav-link";

export default function Participate() {
    return (
        <ul>
            <div className="p-[3.75rem]">
                <SubNavHeading text="Learning Center" />
                <SubNavLink text="Wallets" href="/wallets" />
                <SubNavLink text="Get FlareDrops" href="/flaredrops" />
                <SubNavLink text="Delegate & Stake" href="/delegate-and-stake" />
                <SubNavLink text="Vote" href="/vote" />
                <SubNavLink text="Flare Portal" href="/portal" icon />
                <SubNavLink text="WhitePaper" href="/whitepaper" />
            </div>
            <div className="border-t p-[3.75rem]">
                <SubNavHeading text="Community" />
                <SubNavLink text="Community Resources" href="/whitepaper" />
                <SubNavLink text="Career" href="/career" />
            </div>
        </ul>
    );
}
