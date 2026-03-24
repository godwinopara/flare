import { Button } from "@/components/ui/button";
import SubNavLink from "./subnav-link";

export default function News() {
    return (
        <div className="relative">
            <ul className="p-[3.75rem]">
                <SubNavLink text="News" href="/new" />
                <SubNavLink text="Past Events" href="/new" />
                <SubNavLink text="Upcoming Events" href="/new" />
            </ul>

            <div className="pl-[3.75rem] grid gap-y-5">
                <p className="text-[0.875rem] leading-[1.18125rem] font-bold text-[#777] mt-0 tracking-[1.4px]">
                    SUBSCRIBE TO THE FLARE <br /> NEWSLETTER
                </p>
                <Button className="bg-[#a11041] cursor-pointer hover:bg-primary-2 py-2 px-5 w-[110px]">
                    Subscribe
                </Button>
            </div>

            <img
                src="/images/newsletter.webp"
                alt=""
                className="absolute w-[250px] right-0 -bottom-8 object-contain object-center"
            />
        </div>
    );
}
