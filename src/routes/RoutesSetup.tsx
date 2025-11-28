import { Routes, Route } from "react-router";
import App from "../App";

export default function RoutesSetup() {
    return (
        <Routes>
            <Route path="/" element={<div>nomatch</div>}/>
            <Route path="*" element={<App/>}/>
        </Routes>
    );
}
