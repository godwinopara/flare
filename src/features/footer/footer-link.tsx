import { Link } from "react-router";
import type { IFooterLink } from "./types";

export default function FooterLink({ linkName, url }: IFooterLink) {
    return (
        <li className="mr-4 pr-4 text-sm border-r  border-[#e7e7e7] text-[#777] hover:text-primary-1">
            <Link to={url}>{linkName}</Link>
        </li>
    );
}
