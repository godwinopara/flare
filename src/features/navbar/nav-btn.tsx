interface INavBtn {
    title: string;
    isActive: boolean;
    onClick: () => void;
}

export default function NavBtn({ title, isActive, onClick }: INavBtn) {
    return (
        <button
            onClick={onClick}
            className={`flex items-center justify-center py-2 px-4 font-medium leading-[1.25rem] text-[0.95rem] cursor-pointer ${
                isActive ? "text-primary-1" : ""
            }`}
        >
            {title}
            <span
                className={`ml-1.5 transition delay-100 mt-1 ${
                    isActive ? "opacity-full" : "opacity-0"
                }`}
            >
                <svg
                    width="15"
                    height="7"
                    viewBox="0 0 8 6"
                    fill=""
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
}
