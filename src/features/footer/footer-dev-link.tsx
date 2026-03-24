import type { IFooterLink } from "./types";

export default function FooterDevLink({ linkName, url }: IFooterLink) {
    return (
        <li className="group text-base mb-4">
            <a href={url} className="flex items-center gap-x-2 leading-[1.25rem]">
                <div className="group-hover:text-primary-1 text-sm">{linkName}</div>
                <svg
                    className="fill-[#777] group-hover:fill-primary-1 transition-colors duration-300 w-[0.7em]"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill=""
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M13.9307 4.30305L2.36686 15.8669L0.936521 14.4365L12.5003 2.87272L1.63691 2.87272L1.65169 0.84831H15.9551V15.1517L13.9307 15.1665L13.9307 4.30305Z"
                        fill=""
                    ></path>
                </svg>
            </a>
        </li>
    );
}
