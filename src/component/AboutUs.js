import hinhanhconbo from '../assets/img/chuong_bo.jpg'
import '../assets/AboutUs.css'
import Button from './Button';
import { FaLeaf, FaHeartbeat } from "react-icons/fa";
import { GiCow, GiMilkCarton } from "react-icons/gi";


export default function AboutUs() {
    return (
        <>
            <section id="about">
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <img src={hinhanhconbo} className='w-100' alt="Chuồng Bò Cung Cấp Sữa Tươi Nguyên Chất Mỗi Ngày" />
                        </div>
                        <div className="col-md-6 introduce">
                            <h2>Thông Tin Về Sữa Bò</h2>
                            <p>Sữa tươi được vắt từ những con bò khỏe mạnh, được chăm sóc và cung cấp nguồn thức ăn sạch, đầy đủ dinh dưỡng, đảm bảo an toàn tuyệt đối cho sức khỏe. <b>Chúng tôi đảm bảo các yếu tố sau:</b> </p>
                            <ol>
                                <li><GiMilkCarton style={{ color: '#F1C27D' }} /> Sữa nóng (mới) được mang về mỗi ngày.</li>
                                <li><FaLeaf style={{ color: '#6BBE44' }} /> Sữa tươi 100% không chất bảo quản.</li>
                                <li><GiCow style={{ color: '#8B6B3E' }} />  Vắt từ những con bò khỏe mạnh, ăn uống đầy đủ và sạch sẽ.</li>
                                <li><FaHeartbeat style={{ color: '#E57373' }} /> Giàu dinh dưỡng, an toàn cho mọi lứa tuổi.</li>
                            </ol>
                            <strong>ĐẶC BIỆT:  sữa bò nóng luôn có nếu quý khách đến vào khung giờ 6:30 sáng hoặc 4:00 chiều.</strong>
                            <Button />
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}
