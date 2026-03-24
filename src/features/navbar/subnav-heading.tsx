interface ISubNavHeading {
    text: string;
}

export default function SubNavHeading({ text }: ISubNavHeading) {
    return (
        <li className="text-[0.965rem] list-none leading-[1.18125rem] font-bold tracking-[.1em] mb-5 text-[#777]">
            {text}
        </li>
    );
}
