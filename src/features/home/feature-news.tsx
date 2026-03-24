import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Button } from "@/components/ui/button";
import { GoArrowRight } from "react-icons/go";
import { Link } from "react-router";

export default function FeaturedNews() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
    };

    return (
        <div className="max-w-[65%] mx-auto mb-20">
            <Slider {...settings}>
                <FeaturedNewsCard
                    featImg="/images/particle2.png"
                    img="/images/Flare-2.svg"
                    description="Flare 2.0 Vision Part 1: Expand Flare consensus across chain"
                    btn="FLARE UPDATES"
                    date="MAR 19, 2025"
                />
                <FeaturedNewsCard
                    featImg="/images/particle1.png"
                    img="/images/FAssets-2.svg"
                    description=" FAssets V1.1: Boosting liquidity, efficiency and growth ahead of V2"
                    btn="FLARE UPDATES"
                    date="MAR 24, 2025"
                />
                <FeaturedNewsCard
                    featImg="/images/particle4.png"
                    img="/images/Flare-2.svg"
                    img2="/images/google.png"
                    description="Flare Hackathon showcases Verifiable AI on Blockchain with Google Cloud Confidential Space"
                    btn="PAST EVENT"
                    date="MAR 19, 2025"
                />
            </Slider>
        </div>
    );
}

interface IFeaturedNewsCard {
    featImg: string;
    img: string;
    img2?: string;
    description: string;
    btn: string;
    date: string;
}

const FeaturedNewsCard = ({ featImg, img, img2, description, btn, date }: IFeaturedNewsCard) => {
    return (
        <div className="mb-10">
            <div className="mb-8 ">
                <Link
                    to="/news"
                    className="flex  text-sm text-primary-3 hover:text-primary-2 tracking-[1.4px] font-bold items-center justify-end gap-x-2"
                >
                    <span>READ MORE</span>
                    <GoArrowRight className="text-xl" />
                </Link>
            </div>
            <div className="grid grid-cols-2 items-center gap-x-12">
                <div className="h-[280px] w-full">
                    <img
                        src={featImg}
                        alt="featured image"
                        className="object-contain object-center h-full w-full"
                    />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-primary-gray tracking-[0.0625rem] leading-[1.18125rem] mb-6">
                        FLARE FEATURED NEWS
                    </h4>
                    <div className="flex items-center gap-x-8">
                        <div className="max-w-[calc(50%-0.6rem)] mb-2">
                            <img src={img} alt="" className="object-contain object-center block" />
                        </div>
                        <div className="max-w-[calc(50%-0.6rem)] mb-2">
                            <img src={img2} alt="" className="object-contain object-center block" />
                        </div>
                    </div>
                    <p className="text-2xl mb-3">{description}</p>
                    <div className="flex items-baseline gap-x-10">
                        <Button className="bg-transparent hover:bg-white cursor-default text-xs tracking-[1.2px] border border-primary-gray text-primary-2">
                            {btn}
                        </Button>
                        <span className="text-sm font-bold text-dark-1 tracking-[1.4px]">
                            {date}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};
