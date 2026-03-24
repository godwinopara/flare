import type { ReactNode } from "react";
import Footer from "@/features/footer/footer";
import NavBar from "@/features/navbar/navbar";

interface ILayout {
    children: ReactNode;
}
export default function Layout({ children }: ILayout) {
    return (
        <>
            <NavBar />
            <main>{children}</main>
            <Footer />
        </>
    );
}
