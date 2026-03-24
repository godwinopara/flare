import { Button } from "./ui/button";
import { PiArrowUpRight } from "react-icons/pi";

interface IHeroOne {
    sub_title: string;
    title: string;
    btn_text: string;
    img: string;
}

export default function HeroOne({ sub_title, title, btn_text, img }: IHeroOne) {
    return (
        <section className="min-h-[22.5rem] py-12 px-5 lg:px-0 lg:py-16 overflow-hidden mx-auto flex items-center bg-primary-gray2">
            <div className="container-mx w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
                {/* Left: text */}
                <div className="flex justify-start lg:justify-end items-center">
                    <div className="w-full lg:w-4/5 lg:ml-auto">
                        <h3 className="text-lg lg:text-2xl tracking-normal leading-7 lg:leading-8 mb-2">
                            {sub_title}
                        </h3>
                        <h1 className="text-3xl sm:text-4xl lg:text-[4rem] leading-tight lg:leading-[5.375rem] max-w-full lg:max-w-[500px]">
                            {title}
                        </h1>
                        <Button className="mt-6 rounded-[10px] cursor-pointer py-5 lg:py-6 px-5 text-sm lg:text-base bg-primary-3 hover:bg-primary-3-foreground flex items-center gap-x-3 lg:gap-x-4">
                            <span>{btn_text}</span>
                            <div className="w-[20px] text-3xl lg:text-4xl">
                                <PiArrowUpRight />
                            </div>
                        </Button>
                    </div>
                </div>

                {/* Right: image — hidden on mobile, visible from lg */}
                <div className="relative h-64 lg:h-full hidden lg:block">
                    <img
                        src={img}
                        alt={sub_title}
                        className="absolute top-1/2 left-1/2 w-auto max-w-none h-auto max-h-full transform -translate-x-1/2 -translate-y-1/2"
                    />
                </div>
            </div>
        </section>
    );
}