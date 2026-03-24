interface IWhyVoteCard {
    img: string;
    title: string;
    description: string;
}

export default function WhyVoteCard({ img, title, description }: IWhyVoteCard) {
    return (
        <div className="pr-16 pb-6 nth-[4]:border-b-0 nth-[3]:border-b-0 border-r border-b pt-8 even:pl-8">
            <div className="flex items-center gap-x-4 mb-4">
                <img src={img} alt="" />
                <h3 className="text-xl leading-[27px] tracking-[0.8px] font-bold">{title}</h3>
            </div>
            <p className="text-lg text-primary-gray">{description}</p>
        </div>
    );
}
