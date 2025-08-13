import { Helmet } from 'react-helmet';
import SafeProduct from '../component/SafeProduct';
import StepCookMilk from '../component/StepCookMilk';

export default function FomurlarNoticePage() {
    return (
        <>
            <Helmet>
                <title>Công Thức Chế Biến</title>
            </Helmet>
            <SafeProduct />
            <StepCookMilk />
        </>
    );
}
