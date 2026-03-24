import { GoArrowRight } from "react-icons/go";

interface IFeatureCard2 {
    title: string;
    img: string;
    description: string;
}

export default function FeatureCard2({ title, img, description }: IFeatureCard2) {
    return (
        <div className="bg-primary-4 p-6 rounded-[10px] mb-5 group hover:bg-primary-5 cursor-pointer">
            <div className="flex items-center gap-x-2 mb-2 relative">
                <div className="h-8 w-8">
                    <img src={img} alt="" />
                </div>
                <div className="flex items-center gap-x-2 border-b-2 border-transparent group-hover:border-primary-1">
                    <h3 className="text-xl leading-[1.6875rem] font-bold text-primary-1">
                        {title}
                    </h3>
                    <div className="text-2xl text-primary-1">
                        <GoArrowRight />
                    </div>
                </div>
            </div>
            <p className="text-sm text-dark-1">{description}</p>
        </div>
    );
}
