import { Link } from "react-router";

export default function ParticipantCards() {
    return (
        <section className="container-mx grid grid-cols-4 items-center gap-x-6 mb-18">
            <ParticipantCard
                img="/images/flaredrop_4x.webp"
                title="Get FlareDrops"
                description="Wrap FLR to earn rewards"
            />
            <ParticipantCard
                img="/images/dandstake.webp"
                title="Delegate & Stake"
                description="A simple and effective way of boosting rewards while contributing to Flare's security"
            />
            <ParticipantCard
                img="/images/Vote_Hero.webp"
                title="Vote"
                description="Participate in transparent, on-chain governance to define the future of Flare"
            />
            <ParticipantCard
                img="/images/Community_Header.webp"
                title="Community"
                description="Explore applications building on Flare"
            />
        </section>
    );
}

interface IParticipantCard {
    img: string;
    title: string;
    description: string;
}

const ParticipantCard = ({ img, title, description }: IParticipantCard) => {
    return (
        <Link
            to="#"
            className="flex items-center group hover:scale-105 transition-all delay-200 ease-in rounded-[10px] hover:bg-primary-5 flex-col gap-4 h-full p-6 bg-primary-4"
        >
            <div className="relative w-[min(100%,250px)] aspect-[1]">
                <img
                    src={img}
                    alt=""
                    className="absolute top-0 left-0 w-full h-full object-contain object-center"
                />
            </div>
            <div className="flex items-center gap-x-2 border-b-2 border-[rgba(0,0,0,0)] group-hover:border-primary-1">
                <h2 className="text-2xl leading-8 text-primary-1">{title}</h2>
                <div>
                    <svg
                        className="fill-primary-1"
                        width="21"
                        height="21"
                        viewBox="0 0 21 21"
                        fill=""
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                    >
                        <path
                            d="M16.5431 11.1254L0.189453 11.1254L0.189453 9.10262L16.5431 9.10262L8.86155 1.42102L10.3035 0L20.4175 10.114L10.3035 20.228L8.86155 18.807L16.5431 11.1254Z"
                            fill=""
                        ></path>
                    </svg>
                </div>
            </div>
            <p className="text-sm text-center text-primary-gray">{description}</p>
        </Link>
    );
};
