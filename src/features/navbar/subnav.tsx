import Developers from "./developers";
import Network from "./network";
import News from "./news";
import Participate from "./participate";
import Products from "./products";

interface ISubNav {
    activeSubNav: string | null;
}
export default function SubNav({ activeSubNav }: ISubNav) {
    const renderSubNavContent = () => {
        switch (activeSubNav) {
            case "participate":
                return <Participate />;
            case "products":
                return <Products />;
            case "developers":
                return <Developers />;
            case "networks":
                return <Network />;
            case "news":
                return <News />;
        }
    };

    return (
        <div
            className={`fixed overflow-y-auto transition-all duration-300 ease-in-out top-32 w-1/2 h-[calc(100vh-8rem)] max-w-[628.667px] font-medium border-l right-0 bg-white z-[100] ${
                activeSubNav ? "translate-x-0" : "translate-x-full"
            }`}
        >
            {activeSubNav && renderSubNavContent()}
        </div>
    );
}
