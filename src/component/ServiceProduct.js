import '../assets/ServiceProduct.css'
import yogurt from '../assets/img/yogurt.jpg'
import yogurt2 from '../assets/img/yogurt2.jpg'
import { FaShoppingBasket, FaIceCream, FaLeaf, FaSnowflake } from "react-icons/fa";
import { GiMilkCarton } from "react-icons/gi";
import Button from './Button';

export default function ServiceProduct() {
    return (
        <>
            <section id="service">
                <div className="container-fluid">
                    <div className="row ">
                        <div className="col-md-6 introduce">
                            <h2><FaShoppingBasket style={{ color: "#F1C27D" }} /> Các Sản Phẩm Khác Ngoài Sữa</h2>
                            <p>Ngoài sữa tươi nguyên chất, chúng tôi còn cung cấp <FaIceCream style={{ color: "#E57373" }} />  sữa chua làm từ nguồn sữa bò tươi giàu dinh dưỡng <FaLeaf style={{ color: "#6BBE44" }} />, giữ trọn hương vị thơm ngon tự nhiên và tốt cho sức khỏe. Sữa chua tại đây <FaSnowflake style={{ color: "#29B6F6" }} />🚫 hoàn toàn không sử dụng đá và <GiMilkCarton style={{ color: "#F1C27D" }} />🚫 không pha sữa đặc, đảm bảo độ nguyên chất và thuần khiết.</p>
                            <Button />
                        </div>
                        <div className="col-md-6 ">
                            <div className="d-flex justify-content-end">
                                <div className="image me-3" style={{ width: '48%' }}>
                                    <img src={yogurt} className='w-100' alt="Yaua hình ảnh" />
                                </div>
                                <div className="image " style={{ width: '48%' }}>
                                    <img src={yogurt2} className='w-100' alt="Yaua hình ảnh" />
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
