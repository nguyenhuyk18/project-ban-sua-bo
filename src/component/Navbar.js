import logo_cow from '../assets/img/logo_cow.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

import { NavLink, Link } from "react-router";

import '../assets/Navbar.css'

export default function Navbar() {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container">
                    <Link className="navbar-brand d-flex align-items-center justify-content-between" to={"/"}>
                        <span className='avatar-brand d-block'>
                            <img src={logo_cow} alt="" />
                        </span>
                        <i className='ms-2'>Sữa Bò Tươi Nguyên Chất</i>
                    </Link>
                    <button className="navbar-toggler d-lg-none" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="collapsibleNavId">
                        <ul className="navbar-nav mx-auto mt-2 mt-lg-0 ">
                            <li className="nav-item">
                                <NavLink className="nav-link w-100" to={"/"}>Trang Chủ
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link w-100" to={"/cooking.html"} >Cách Nấu Sữa
                                </NavLink>
                            </li>
                            {/* <li className="nav-item">
                                <a className="nav-link w-100" href="#">Giới Thiệu</a>
                            </li> */}
                            <li className="nav-item">
                                <NavLink className="nav-link w-100" to={"/contact.html"}>Liên Hệ</NavLink>
                            </li>
                        </ul>
                        <div className="d-flex my-2 my-lg-0 social">
                            <div>
                                <a href="https://www.facebook.com/share/16Z7nhobiS/" target='_blank'>
                                    <FontAwesomeIcon icon={faFacebook} size="2x" color="#1877F3" />
                                </a>
                            </div>
                            <div>
                                <a href="mailto: kewwihuy@gmail.com">
                                    <FontAwesomeIcon icon={faEnvelope} size="2x" color="#EA4335" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>


        </>
    );
}
