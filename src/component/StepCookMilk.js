import { GiMilkCarton, GiCookingPot } from "react-icons/gi";
import { FaFireAlt, FaUtensilSpoon, FaRegSmileBeam } from "react-icons/fa";
import { MdLocalDrink } from "react-icons/md";
import suasaukhinau from '../assets/img/sua_bo_sau_nau.jpg'
import '../assets/StepCookMilk.css'
import { FaFaceGrinTongue } from "react-icons/fa6";
import { FaTrophy } from "react-icons/fa";

export default function StepCookMilk() {
    return (
        <>
            <section id="stepcooking">
                <div className="container-fluid">
                    <div className="milk-cooking">
                        <h2><GiMilkCarton style={{ color: "#F1C27D" }} /> Hướng Dẫn Nấu Sữa</h2>
                        <div className="text-center">
                            <strong className="text-danger" >LƯU Ý : KHI NẤU CÁC BẠN NÊN GIÁM SÁT TRÁNH TRƯỜNG HỢP BỊ TRÀO LÊN KHI SỮA SÔI LÊN Ở BƯỚC 4 GÂY DƠ BẾP</strong>
                        </div>

                        <ul>
                            <li>1. <GiCookingPot style={{ color: "#8B6B3E" }} /> Đổ sữa vào nồi sau khi mua về.</li>
                            <li>2. <FaFireAlt style={{ color: "#E57373" }} /> Bắt lửa nấu sữa.</li>
                            <li>3. <FaUtensilSpoon style={{ color: "#6BBE44" }} /> Thêm gia vị như đường (nếu muốn).</li>
                            <li>4. <MdLocalDrink style={{ color: "#29B6F6" }} /> Đợi đến khi sữa sôi lên.</li>
                            <li>5. <FaFireAlt style={{ color: "#E57373" }} /> Tắt lửa.</li>
                            <li>6. <FaRegSmileBeam style={{ color: "#FBC02D" }} /> Và cuối cùng là tận hưởng!</li>
                        </ul>
                    </div>
                </div>
            </section>
            <section id="result">
                <div className="images">
                    <h2 className="mb-5"><FaTrophy style={{ color: "#FBC02D" }} /> Thành Quả Sau Khi Nấu Sữa Hoàn Tất</h2>
                    <figure className="w-50 m-auto">
                        <img src={suasaukhinau} alt="Trulli" style={{ width: '100%' }} />
                        <figcaption className="text-center"><FaFaceGrinTongue style={{ color: "#FBC02D" }} /> Tận hưởng những giọt sữa mà chúng ta nấu thôi nào !!!</figcaption>
                    </figure>
                </div>
            </section>
        </>
    );
}