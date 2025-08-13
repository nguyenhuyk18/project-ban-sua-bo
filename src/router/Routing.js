import Layout from "../component/Layout";
import { Routes, Route } from "react-router";
import HomePage from "../page/HomePage";
import FomurlarNoticePage from "../page/FomurlarNoticePage";
import ContactPage from "../page/ContactPage";

export default function Routing() {
    return (
        <Routes >
            <Route element={< Layout />}>
                <Route index element={<HomePage />} />
                <Route path="cooking.html" element={<FomurlarNoticePage />} />
                <Route path="contact.html" element={<ContactPage />} />
            </Route>
        </Routes >
    );
}
