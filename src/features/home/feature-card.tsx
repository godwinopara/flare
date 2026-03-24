interface IFeatureCard {
    title: string;
    desc: string;
}

export default function FeatureCard({ title, desc }: IFeatureCard) {
    return (
        <div className="group hover:bg-[#f6f6f6] cursor-pointer p-4 rounded-[10px] mb-4">
            <h3 className="text-xl group-hover:underline leading-[1.6875rem] tracking-[0.04em] font-bold mb-2">
                {title}
            </h3>
            <p className="text-base text-primary-gray">{desc}</p>
        </div>
    );
}
