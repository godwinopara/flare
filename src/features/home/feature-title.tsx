interface IFeaturesTitle {
    title: string;
}

export default function FeaturesTitle({ title }: IFeaturesTitle) {
    return (
        <h2 className="text-[0.75rem] leading-[1.0125rem] tracking-[0.075rem] uppercase mb-4 text-primary-gray font-bold">
            {title}
        </h2>
    );
}
