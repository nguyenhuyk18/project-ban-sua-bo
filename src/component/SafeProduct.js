import { FaExclamationTriangle, FaSnowflake, FaHourglassHalf, FaRegCalendarAlt } from "react-icons/fa";
import { GiCookingPot, GiMilkCarton } from "react-icons/gi";
import '../assets/SafeProduct.css'

export default function SafeProduct() {
    return (
        <>
            <section id="safe">
                <div className="container">
                    <h2><GiMilkCarton style={{ color: "#F1C27D" }} /> Bảo Quản Sữa Tươi Như Thế Nào?</h2>
                    <p><FaExclamationTriangle style={{ color: "#E57373" }} /> Vì sữa không chứa chất bảo quản nên rất dễ hư nếu không được bảo quản kỹ. Đây là một bước quan trọng để giữ trọn dinh dưỡng và hương vị. <strong>Vui lòng thực hiện theo các bước sau để bảo quản sữa thật tốt nhất nhé !!!</strong> </p>
                    <ol>
                        <li><GiCookingPot style={{ color: "#8B6B3E" }} /> Sau khi mua về, hãy nấu ngay trong ngày.</li>
                        <li><FaSnowflake style={{ color: "#29B6F6" }} /> Nếu không uống ngay, hãy để sữa trong tủ lạnh sau khi nấu.</li>
                        <li><FaHourglassHalf style={{ color: "#FBC02D" }} /> Tránh để sữa ở nhiệt độ phòng quá lâu.</li>
                        <li><FaRegCalendarAlt style={{ color: "#6BBE44" }} /> Sử dụng sữa trong vòng 2–3 ngày để đảm bảo chất lượng.</li>
                    </ol>
                </div>
            </section>
        </>
    );
}
