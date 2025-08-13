import Navbar from './Navbar';
import Footer from './Footer';
import { Outlet } from "react-router";
import NavbarMobile from './NavbarMobile';

export default function Layout() {
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
            <NavbarMobile />
        </>
    );
}
