import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import logo_cow from '../assets/img/logo_cow.png';
import '../assets/NavbarMobile.css'
import { NavLink } from "react-router";
export default function NavbarMobile() {
    return (
        <>
            <div className="offcanvas offcanvas-start" tabIndex={-1} id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
                <div className="offcanvas-header">
                    <div className="offcanvas-title d-flex align-items-center" id="offcanvasMenuLabel">
                        <span className='avatar-brand w-25 d-block'>
                            <img src={logo_cow} className="w-100" alt="" />
                        </span>
                        <i className='ms-2  ' style={{ fontSize: '15px' }} > Sữa Bò Tươi Nguyên Chất</i>
                    </div>
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div className="offcanvas-body">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <NavLink className="nav-link w-100" to={"/"}>Trang Chủ
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link w-100" to={"/cooking.html"} >Cách Nấu Sữa
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link w-100" to={"/contact.html"}>Liên Hệ</NavLink>
                        </li>
                    </ul>
                    <div className="d-flex mt-3 social">
                        <div>
                            <a href="https://www.facebook.com/share/16Z7nhobiS/" target='_blank' rel="noopener noreferrer">
                                <FontAwesomeIcon icon={faFacebook} size="2x" color="#1877F3" />
                            </a>
                        </div>
                        <div className="ms-3">
                            <a href="mailto: kewwihuy@gmail.com">
                                <FontAwesomeIcon icon={faEnvelope} size="2x" color="#EA4335" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
