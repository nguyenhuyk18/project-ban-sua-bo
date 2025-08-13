import AboutUs from "../component/AboutUs";
import HeroSection from "../component/HeroSection";
import Helmet from 'react-helmet'
import ServiceProduct from "../component/ServiceProduct";


export default function HomePage() {
    return (
        <>
            <Helmet>
                <title>Sữa Bò Tươi</title>
            </Helmet>
            <HeroSection />
            <AboutUs />
            <ServiceProduct />

        </>
    );
}
