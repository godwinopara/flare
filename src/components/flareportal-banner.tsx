import { PiArrowUpRight } from "react-icons/pi";
import { Button } from "./ui/button";

interface IFlarePortalBanner {
    btnText: string;
    img: string;
}

export default function FlarePortalBanner({ btnText, img }: IFlarePortalBanner) {
    return (
        <section className="flex items-center justify-between border overflow-hidden mt-16 mb-8 bg-primary-gray3">
            <div className="h-[276px] w-[276px]">
                <img
                    src={img}
                    alt=""
                    className="transform -translate-y-[35%] object-center object-cover scale-150"
                />
            </div>
            <div>
                <Button className="rounded-[10px] cursor-pointer py-7 px-6 text-2xl leading-8 bg-primary-3 hover:bg-primary-3-foreground flex items-center gap-x-4">
                    <span>{btnText}</span>
                    <div>
                        <PiArrowUpRight style={{ height: "30px", width: "30px" }} />
                    </div>
                </Button>
            </div>
            <div className="h-[276px] w-[276px]">
                <img
                    src={img}
                    alt=""
                    className="transform translate-y-[35%] object-center object-cover scale-[1.5]"
                />
            </div>
        </section>
    );
}
