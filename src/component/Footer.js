import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '../assets/Footer.css';
import logo_sua from '../assets/img/logo_cow.png'
import { faFacebook } from '@fortawesome/free-brands-svg-icons';
import zalo_icon from '../assets/img/zalo-icon.png'
import { faEnvelope, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';

export default function Footer() {
    return (
        <>
            <div className="footer-main py-5">
                <div className="container">
                    <div className="row gy-4 align-items-start">

                        <div className="col-lg-6">
                            <div className="d-flex align-items-center mb-2 logo-foot">
                                <span className="logo-icon d-flex align-items-center justify-content-left">
                                    <img src={logo_sua} alt='logo' />
                                </span>
                                <i className="footer-logo-text fw-bold">
                                    Sữa Bò Tươi Nguyên Chất
                                </i>
                            </div>
                            <div className="footer-slogan mb-3 fst-italic text-muted">
                                Sữa Bò Tươi Nguyên Chất - Không Chất Bảo Quản
                            </div>
                            <div className="footer-social d-flex gap-3 ">
                                <a href="https://www.facebook.com/share/16Z7nhobiS/" className="footer-social-icon" title="Facebook" target="_blank">
                                    <FontAwesomeIcon icon={faFacebook} size="2x" color="#1877F3" />
                                </a>
                                <a href="https://zalo.me/0772661005" className="footer-social-icon" title="Zalo" target="_blank">
                                    <img src={zalo_icon} alt="Zalo" style={{ width: 32, height: 32, borderRadius: '50%' }} />
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="footer-title mb-2"><i className="fa-solid fa-headset me-1" /> LIÊN HỆ</div>
                            <ul className="footer-list list-unstyled mb-0">
                                <li><a href="https://www.facebook.com/bo.lai.boc" target="_blank"><FontAwesomeIcon icon={faFacebook} size="lg" color="#1877F3" /><b>Facebook: </b> Bờ Lai Bóc</a></li>
                                <li><a href="tel:0907848768"><FontAwesomeIcon icon={faPhone} size="lg" color="#34A853" /><b>Số Điện Thoại: </b>0772661005</a></li>
                                <li><a href="mailto:kewwihuy@gmail.com"><FontAwesomeIcon icon={faEnvelope} size="lg" color="#EA4335" /><b>Email: </b>kewwihuy@gmail.com</a></li>
                                <li>  <FontAwesomeIcon icon={faLocationDot} size="lg" color="#e74c3c" style={{ marginRight: 8 }} /><i className="fa-solid fa-location-dot" /><b>Địa chỉ: </b>15, Đường T6, Phường Tây Thạnh, Quận Tân Phú</li>
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
            <footer className="footer-bottom text-center">
                COPYRIGHT BY NGUYỄN ĐỨC HUY - @2025
            </footer>
        </>

    );
}
