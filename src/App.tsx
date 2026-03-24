import { Route, Routes } from "react-router";
import HomePage from "./pages/home";
import FlareDrops from "./pages/flaredrops";
import DelegateAndStake from "./pages/delegate-and-stake";
import Vote from "./pages/vote";
import Portal from "./pages/portal";
import PortalLayout from "./layout/portal-layout";
import Voting from "./pages/voting";
import Management from "./pages/manangement";
import Whitepapers from "./pages/whitepaper";
import FAssets from "./pages/fassets";
import FlareDataConnector from "./pages/flare-data-connector";

function App() {
    return (
        <Routes>
            <Route element={<HomePage />} path="/" />
            <Route element={<FlareDrops />} path="/flaredrops" />
            <Route element={<DelegateAndStake />} path="/delegate-and-stake" />
            <Route element={<Vote />} path="/vote" />
            <Route element={<Whitepapers />} path="/whitepaper" />
            <Route element={<FAssets />} path="/products/fassets" />
            <Route element={<FlareDataConnector />} path="/products/flare-data-connector" />
            <Route element={<PortalLayout />} path="/portal" >
                <Route index element={<Portal />} />
                <Route element={<Portal/>} path='account' />
                <Route element={<Portal/>} path='staking'/>
                <Route element={<Portal/>} path='usdto'/>
                <Route element={<Voting/>} path='voting'/>
                <Route element={<Management/>} path='management'/>
            </Route>

        </Routes>
    );
}

export default App;
