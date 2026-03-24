interface IStepCard {
    step: string;
    description: string;
}

export default function StepCard({ step, description }: IStepCard) {
    return (
        <div>
            <h3 className="leading-6 mb-2">{step}</h3>
            <p className="text-primary-gray w-[90%] text-lg">{description}</p>
        </div>
    );
}
