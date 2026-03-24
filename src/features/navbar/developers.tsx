import { Link } from "react-router";
import SubNavHeading from "./subnav-heading";
import SubNavLink from "./subnav-link";

export default function Developers() {
    return (
        <>
            <ul>
                <li className="p-[3.75rem] pb-8">
                    <SubNavHeading text="Dev Web Resources" />
                    <div>
                        <SubNavLink text="Flare Developer Resources" href="/flare" />
                        <SubNavLink text="Grants" href="/flare" />
                        <SubNavLink text="Developer Support" href="/flare" />
                    </div>
                </li>

                <li className="bg-[#f6f6f6] mx-[1.5rem] pb-2 rounded-lg">
                    <div className="mb-[3.7rem] grid gap-y-6">
                        <div className="px-10 mt-6">
                            <SubNavHeading text="Dev hub" />
                        </div>
                        <DeveloperCard
                            text="Getting Started"
                            img="/images/flaredark.svg"
                            url="/flare"
                        />
                        <DeveloperCard text="FAssets" img="/images/product1.svg" url="/flare" />
                        <DeveloperCard
                            text="Flare Data Connector Docs"
                            img="/images/product2.svg"
                            url="/flare"
                        />
                        <DeveloperCard
                            text="Flare Time Series Oracle Docs"
                            img="/images/product3.svg"
                            url="/flare"
                        />
                    </div>
                </li>
            </ul>
        </>
    );
}

interface IDeveloperCard {
    text: string;
    img: string;
    url: string;
}

const DeveloperCard = ({ text, img, url }: IDeveloperCard) => {
    return (
        //p1.75
        <Link
            to={url}
            className="flex items-center gap-x-5 ml-[30px] px-4 mt-0 hover:text-primary-1"
        >
            <img src={img} alt={img} />
            <h2 className="text-3xl">{text}</h2>
        </Link>
    );
};
