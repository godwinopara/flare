import { Button } from "@/components/ui/button";

export default function Hero() {
    return (
        <section className="relative bg-primary-gray2 container-mx rounded-[16px] px-6 mx-auto border min-h-screen flex items-center justify-center text-center">
            <div className="relative z-10">
                <div className="flex items-center justify-center mb-4">
                    <img src="/images/Flare.svg" alt="logo" />
                </div>
                <div>
                    <h1 className="text-[2.5rem] leading-[3.375rem] font-medium max-w-[38.125rem] mb-2">
                        The blockchain for data
                    </h1>
                    <p className="max-w-[465px] mx-auto mb-6 text-xl text-primary-gray">
                        Flare is a full-stack layer 1 solution designed for data intensive use
                        cases.
                    </p>
                    <Button className="text-base leading-[1.5rem] bg-primary-3 px-5 py-5.5 cursor-pointer rounded-[10px]">
                        Start building
                    </Button>
                </div>
            </div>
            <div className="absolute left-0 right-0 rounded-[16px]">
                <video
                    className="w-full h-full object-cover object-center"
                    autoPlay
                    muted
                    loop
                    playsInline
                    disablePictureInPicture
                    controls={false}
                    aria-label="Background hero video"
                >
                    <source src="/videos/home_hero.mp4" type="video/mp4" />
                    {/* Fallback for browsers that don't support MP4 */}
                    <source src="/videos/home_hero.webm" type="video/webm" />
                    {/* Fallback text for unsupported video */}
                    <p className="absolute text-white z-10">
                        Your browser does not support HTML5 video.
                    </p>
                </video>
            </div>
        </section>
    );
}
