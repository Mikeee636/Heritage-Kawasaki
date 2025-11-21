"use client"
import {Container, Row, Col, Card} from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';

function ContactSection() {
    const socialMedia = [
        {
            name: "Facebook",
            icon: "bi-facebook",
            url: "https://web.facebook.com/kawasaki/?_rdc=1&_rdr#",
            color: "#1877F2"
        },
        {
            name: "Instagram",
            icon: "bi-instagram",
            url: "https://www.instagram.com/kawasaki_indonesia/",
            color: "#E4405F"
        },
        {
            name: "Twitter",
            icon: "bi-twitter",
            url: "https://x.com/KawasakiUSA",
            color: "#1DA1F2"
        },
        {
            name: "YouTube",
            icon: "bi-youtube",
            url: "https://www.youtube.com/@KawasakiMotorsEU",
            color: "#FF0000"
        }
    ];

    return (
        <section id="contact" className="py-5 bg-dark bg-gradient">
            <Container className="py-4">
                <Row className="justify-content-center">
                    <Col md={8}>
                        <Card className="p-5 shadow-lg border border-secondary bg-dark bg-opacity-75 rounded-4">
                            <div className="text-center mb-4">
                                <h2 className="display-5 fw-bold mb-3 text-white">Ikuti Kami di Media Sosial</h2>
                                <p className="text-white lead">
                                    Tetap terhubung dengan Kawasaki melalui media sosial resmi kami. 
                                    Dapatkan update terbaru tentang produk, event, dan konten eksklusif.
                                </p>
                            </div>
                            <Row className="g-4 mt-3">
                                {socialMedia.map((social, index) => (
                                    <Col key={index} xs={6} md={3} className="text-center">
                                        <a 
                                            href={social.url} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="text-decoration-none d-block p-4 rounded-4 border border-secondary bg-dark bg-opacity-50 h-100"
                                        >
                                            <i 
                                                className={`bi ${social.icon}`} 
                                                style={{ 
                                                    fontSize: "3rem", 
                                                    color: social.color,
                                                    marginBottom: "0.5rem"
                                                }}
                                            ></i>
                                            <h5 className="text-white mt-3 mb-0 fw-semibold">{social.name}</h5>
                                        </a>
                                    </Col>
                                ))}
                            </Row>
                            <div className="text-center mt-5 pt-4 border-top border-secondary">
                                <p className="text-white mb-0">
                                    <small>Kunjungi media sosial resmi Kawasaki untuk informasi dan update terbaru</small>
                                </p>
                            </div>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </section>        
    )
}

export default ContactSection;