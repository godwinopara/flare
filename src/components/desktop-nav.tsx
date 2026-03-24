import { Link } from "react-router";

export default function DesktopNav() {
    return (
        <header className="py-11">
            <div className="flex items-center justify-between px-6">
                <div className="container mx-auto w-[30%]">
                    <Link to="/">
                        <img src="/images/Flare-2.svg" alt="" className="w-[120px] h-auto" />
                    </Link>
                </div>
                <nav className="w-[65%] ml-auto">
                    <ul className="flex items-center justify-end gap-x-4">
                        <li>
                            <NavBtn title="Participate" />
                        </li>
                        <li>
                            <NavBtn title="Products" />
                        </li>
                        <li>
                            <NavBtn title="Developers" />
                        </li>
                        <li>
                            <NavBtn title="Networks" />
                        </li>
                        <li>
                            <NavBtn title="News & Events" />
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

interface INavBtn {
    title: string;
}

const NavBtn = ({ title }: INavBtn) => {
    return (
        <button className={`flex items-center py-2 px-4 font-medium cursor-pointer`}>
            {title}
            <span className="ml-1 transition delay-200 mt-2 opacity-0">
                <svg
                    width="10"
                    height="6"
                    viewBox="0 0 8 6"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M4.22132 5.22557L0.452148 1.45641L1.15465 0.753906L4.22132 3.82057L7.28798 0.753906L7.99048 1.45641L4.22132 5.22557Z"
                        fill="#E62058"
                    ></path>
                </svg>
            </span>
        </button>
    );
};
