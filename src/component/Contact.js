import '../assets/Contact.css'
import Button from './Button'
export default function Contact() {
    return (
        <>
            <section id="map">
                <h2 className="text-center">LIÊN HỆ</h2>
                <div className="text-center mb-4 ">
                    <i className="fs-5">Khách Hàng Có Thể Đến Địa Điểm Này Để Trực Tiếp Mua Sữa</i>
                    <strong className="d-block text-danger fs-5 mt-2">LƯU Ý: Nên Đến Vào Lúc 6:30 sáng hoặc 4:00 chiều để có thể mua sữa nóng (sữa mới)</strong>
                </div>

                <div className="container">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d483.5889499587718!2d106.61671736418519!3d10.809703240052858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752bef54e763fb%3A0xf52f4f3e082c5946!2zMTUgxJDGsOG7nW5nIFQ2LCBUw6J5IFRo4bqhbmgsIFTDom4gUGjDuiwgSOG7kyBDaMOtIE1pbmgsIFZp4buHdCBOYW0!5e1!3m2!1svi!2s!4v1755101362024!5m2!1svi!2s" width={'100%'} height={450} style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                </div>
                <div className='text-center mt-4'>
                    < Button />
                </div>
            </section>
        </>
    );
}
