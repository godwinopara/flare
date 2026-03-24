import Marquee from "react-fast-marquee";

export default function Community() {
    return (
        <section>
            <h2 className="container-mx text-[1.8rem] tracking-wide leading-9 mb-8 flex items-center justify-center">
                Community
            </h2>
            <Marquee autoFill className="m-0 p-0 overflow-y-hidden">
                <MarqueeCard />
                <MarqueeCard2 />
                <MarqueeCard3 />
            </Marquee>
        </section>
    );
}

// /images/Woman at Flare Google Hackathon Berkeley.webp

const MarqueeCard = () => {
    return (
        <div className="flex items-center">
            <FigureCardBig img="/images/Flare meeting.webp" caption="ETHGlobal Brussels" />

            <div className="space-y-3">
                <FigureCardSmall
                    img="/images/Group of people at Flare event.webp"
                    caption="Flare [Dev] Meetup: Bangalore Edition"
                />
                <FigureCardSmall
                    img="/images/builders at flare google hackathon.webp"
                    caption="Flare x Google Hackathon Berkeley"
                />

                <FigureCardSmall img="images/300.png" caption="" />
            </div>
            <div className="flex flex-col space-y-3">
                <FigureCardMid img="/images/flareevent.png" caption="View All Upcoming Events" />
                <FigureCardMid
                    img="/images/Two women at ETH London.webp"
                    caption="ETH London Hackathon"
                />
            </div>
        </div>
    );
};
const MarqueeCard2 = () => {
    return (
        <div className="flex items-center">
            <FigureCardBig
                img="/images/Speaker_At_Korean_Blockchain_Week.webp"
                caption="Korean Blockchain Week"
            />

            <div className="space-y-3">
                <FigureCardSmall
                    img="/images/Conference room at flare event.webp"
                    caption="ETH London Hackathon"
                />
                <FigureCardSmall img="images/40k.png" caption="" />
                <FigureCardSmall
                    img="/images/Group of people at Flare event outide.webp"
                    caption="ETHGlobal Brussels"
                />
            </div>
        </div>
    );
};
const MarqueeCard3 = () => {
    return (
        <div className="flex items-center">
            <FigureCardBig
                img="/images/Woman at Flare Google Hackathon Berkeley.webp"
                caption="Flare x Google Hackathon Berkeley"
            />

            <div className="space-y-3">
                <FigureCardSmall
                    img="/images/group pic flare google hackathon.webp"
                    caption="Flare x Google Hackathon Berkeley"
                />
                <FigureCardSmall
                    img="images/Man at Flare google hackathon.webp"
                    caption="Flare x Google Hackathon Berkeley"
                />
                <FigureCardSmall
                    img="/images/53671048129_1775bdd618_k-1.webp"
                    caption="Flare x Google Hackathon Berkeley"
                />
            </div>
        </div>
    );
};

interface IFigureCard {
    img: string;
    caption: string;
}
const FigureCardSmall = ({ img, caption }: IFigureCard) => {
    return (
        <figure className="h-[183px] mx-3 relative group">
            <img
                src={img}
                alt="flare community images"
                className="h-full w-full aspect-[1.7/1] object-cover rounded-[10px]"
            />
            <div className="absolute rounded-[10px] inset-0 bg-[rgba(0,0,0,.5)] opacity-0 group-hover:opacity-100 transition-opacity delay-150 ease-in"></div>
            <figcaption className="absolute bottom-0 left-0 p-5 text-white opacity-0 group-hover:opacity-100 transition-opacity delay-150 ease-in">
                <h3 className="text-[1.5rem] text-white">{caption}</h3>
            </figcaption>
        </figure>
    );
};

const FigureCardMid = ({ img, caption }: IFigureCard) => {
    return (
        <figure className="h-[282px] relative group mx-3">
            <img
                src={img}
                alt="flare community"
                className="h-full w-full aspect-[1.7/1] object-cover rounded-[10px]"
            />
            <div className="absolute rounded-[10px] w-full h-full inset-0 bg-[rgba(0,0,0,.5)] opacity-0 group-hover:opacity-100 transition-opacity delay-150 ease-in"></div>
            <figcaption className="absolute bottom-0 left-0 p-5 text-white opacity-0 group-hover:opacity-100 transition-opacity delay-150 ease-in">
                <h3 className="text-[1.5rem] text-white">{caption}</h3>
            </figcaption>
        </figure>
    );
};

const FigureCardBig = ({ img, caption }: IFigureCard) => {
    return (
        <figure className="relative group row-span-3 h-[581px] w-[500px] m-0 p-0">
            <img
                src={img}
                alt="flare commumnity"
                className="h-full object-cover object-center rounded-[10px]"
            />
            <div className="absolute rounded-[10px] inset-0 bg-[rgba(0,0,0,.5)] opacity-0 group-hover:opacity-100 transition-opacity delay-150 ease-in"></div>
            <figcaption className="absolute bottom-0 left-0 p-5 text-white opacity-0 group-hover:opacity-100 transition-opacity delay-150 ease-in">
                <h3 className="text-[1.5rem] text-white">{caption}</h3>
            </figcaption>
        </figure>
    );
};
