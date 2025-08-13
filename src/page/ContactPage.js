import Contact from "../component/Contact";
import Helmet from 'react-helmet'

export default function ContactPage() {
    return (
        <>
            <Helmet>
                <title>Liên Hệ</title>
            </Helmet>
            <Contact />
        </>
    );
}
