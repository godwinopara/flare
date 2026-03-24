import { Link } from "react-router";

interface IProductLinkCard {
    text1: string;
    text2: string;
    img: string;
    url: string;
}

export default function ProductLinkCard({ text1, text2, img, url }: IProductLinkCard) {
    return (
        <li className="p-[3.75rem] border-y group">
            <Link to={`/products/${url}`} className="flex items-center gap-x-10 group-hover:text-primary-1">
                <img src={img} alt="fasset 1" className="w-[74px]" />
                <div className="flex flex-col">
                    <span className="text-[1.75rem]">{text1}</span>
                    <span className="text-[1.25rem] text-[#777] leading-[2rem] tracking-[0.2em]">
                        {text2}
                    </span>
                </div>
            </Link>
        </li>
    );
}
