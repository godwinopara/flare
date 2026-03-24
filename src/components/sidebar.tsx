interface SidebarNavProps {
    links: { id: string; label: string }[];
    activeLink: string;
    onClick: (id: string) => void;
}

export default function Sidebar({ links, activeLink, onClick }: SidebarNavProps) {
    return (
        <div className="sticky top-25 h-screen w-45">
            <h3 className="text-xs leading-4 tracking-[1.2px] mb-4 font-bold text-primary-gray">
                ON THIS PAGE
            </h3>
            <ul className="space-y-4">
                {links.map((link) => (
                    <li
                        key={link.id}
                        onClick={() => onClick(link.id)}
                        className={`relative hover:text-primary-3 p-0 pl-2 text-primary-gray ${
                            activeLink === link.id ? "text-dark-1" : ""
                        }`}
                    >
                        <a href={`#${link.id}`} className="block">
                            {link.label}
                        </a>
                        {activeLink === link.id && (
                            <div className="absolute left-0 top-0 bg-primary-3 h-full w-[3.5px] rounded-[4px]"></div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
