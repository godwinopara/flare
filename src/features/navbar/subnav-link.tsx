import { Link } from "react-router";

interface ISubNavLink {
    text: string;
    href: string;
    icon?: boolean;
}

export default function SubNavLink({ text, href, icon }: ISubNavLink) {
    return (
        <li className="group flex items-center gap-x-1 text-[2rem] mb-4">
            <Link className="group-hover:text-primary-1" to={href}>
                {text}
            </Link>
            {icon && (
                <span>
                    <svg
                        className={`fill-[#232323] group-hover:fill-primary-1`}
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
                </span>
            )}
        </li>
    );
}
