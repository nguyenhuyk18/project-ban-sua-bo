// import React from 'react';
import hinhanhsuabo from '../assets/img/glass-1587258_1920.jpg'
import '../assets/HeroSection.css'
import Button from './Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCow, faLeaf } from '@fortawesome/free-solid-svg-icons';


export default function HeroSection() {
    return (
        <>
            <section id="hero">
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-md-6 introduce">
                            <span>
                                <FontAwesomeIcon icon={faLeaf} style={{ color: "green", marginRight: "8px" }} />
                                Tươi ngon mỗi ngày
                            </span>
                            <h1>
                                <FontAwesomeIcon icon={faCow} style={{ color: 'brown', marginRight: '8px' }} />
                                Sữa tươi nguyên chất – Dinh dưỡng từ thiên nhiên
                            </h1>
                            <p>Được lấy từ nguồn sữa bò tươi thuần khiết, không chất bảo quản, giữ trọn hương vị và dưỡng chất tự nhiên.</p>
                            <Button />
                        </div>
                        <div className="col-md-6">
                            <img src={hinhanhsuabo} className='w-100' alt="Hình Ảnh Sữa Bò" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
