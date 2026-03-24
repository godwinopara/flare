import VideoPlayer from "@/components/video-player";
import { useEffect, useState } from "react";

export default function Stats() {
    const [count, setCount] = useState(224206798);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);
    const stats = [
        {
            title: "Fast",
            value: `${count.toLocaleString()}`,
            description: "1.9 avg block time with single-slot finality",
            videoSrc: "/videos/home_fast_desktop.webm",
        },
        {
            title: "Decentralized",
            value: "100 Data Providers",
            description: "3.3% maximum stake per data provider",
            videoSrc: "/videos/home_providers_desktop.webm",
            reverse: true,
        },
        {
            title: "Secure",
            value: "FLR Staked",
            description: "of which 80% is from the community",
            videoSrc: "/videos/home_secure_desktop.webm",
            icon: true,
        },
    ];
    return (
        <div className="">
            {stats.map((stat, index) => (
                <VideoPlayer key={index} {...stat} />
            ))}
        </div>
    );
}
