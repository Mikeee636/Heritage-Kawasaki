"use client"
import Carousel from 'react-bootstrap/Carousel';
import Link from 'next/link';
import Button from 'react-bootstrap/Button';
import { Container, Row, Col } from 'react-bootstrap';

const HeroSection = () => {
    const slides = [
        {
            id: 1,
            title: "Sejarah Kawasaki",
            subtitle: "Dari Pabrik Kapal Hingga Raksasa Motor Sport",
            description: "Kawasaki Heavy Industries dimulai pada tahun 1896 sebagai pembuat kapal, kemudian berkembang menjadi produsen motor legendaris yang dikenal di seluruh dunia.",
            accentText: "1896"
        },
        {
            id: 2,
            title: "Teknologi & Inovasi",
            subtitle: "Engineering Excellence Sejak 1960",
            description: "Kawasaki terus berinovasi dengan teknologi terdepan, menciptakan motor dengan performa tinggi dan kualitas premium untuk pengendara di seluruh dunia.",
            accentText: "1960"
        },
        {
            id: 3,
            title: "Warisan & Prestasi",
            subtitle: "Championship-Winning Heritage",
            description: "Dengan prestasi di berbagai ajang balap dunia, Kawasaki telah membuktikan keunggulan teknologinya dalam menciptakan motor bertenaga tinggi.",
            accentText: "LEGEND"
        }
    ];

    return (
        <Carousel fade interval={5000} data-bs-theme="dark" controls={true} indicators={true}>
            {slides.map((slide) => (
                <Carousel.Item key={slide.id}>
                    <div 
                        className="position-relative"
                        style={{
                            height: "80vh",
                            minHeight: "700px",
                            background: "linear-gradient(180deg, #0a1a0a 0%, #001a00 50%, #000000 100%)",
                            overflow: "hidden"
                        }}
                    >
                        {/* Hexagonal Pattern Background */}
                        <div 
                            className="position-absolute w-100 h-100"
                            style={{
                                backgroundImage: `
                                    repeating-linear-gradient(30deg, transparent, transparent 35px, rgba(0, 204, 0, 0.03) 35px, rgba(0, 204, 0, 0.03) 70px),
                                    repeating-linear-gradient(60deg, transparent, transparent 35px, rgba(0, 255, 0, 0.02) 35px, rgba(0, 255, 0, 0.02) 70px),
                                    repeating-linear-gradient(120deg, transparent, transparent 35px, rgba(0, 204, 0, 0.03) 35px, rgba(0, 204, 0, 0.03) 70px)
                                `,
                                opacity: 0.4,
                                zIndex: 1
                            }}
                        />

                        {/* Gradient Overlay */}
                        <div 
                            className="position-absolute w-100 h-100"
                            style={{
                                background: "radial-gradient(circle at 30% 50%, rgba(0, 255, 0, 0.1) 0%, transparent 50%)",
                                zIndex: 2
                            }}
                        />

                        <Container className="position-relative h-100" style={{ zIndex: 3 }}>
                            <Row className="h-100 align-items-center">
                                <Col lg={6} className="d-flex flex-column justify-content-center py-5">
                                    {/* Kawasaki Logo Section */}
                                    <div className="d-flex align-items-center mb-5">
                                        {/* K Logo Circle */}
                                        <div 
                                            className="rounded-circle d-flex align-items-center justify-content-center me-4"
                                            style={{
                                                width: "120px",
                                                height: "120px",
                                                background: "linear-gradient(135deg, #00ff00 0%, #00cc00 100%)",
                                                border: "4px solid #00ff00",
                                                boxShadow: "0 0 30px rgba(0, 255, 0, 0.5), inset 0 0 20px rgba(0, 255, 0, 0.3)"
                                            }}
                                        >
                                            <span 
                                                className="text-dark fw-bold"
                                                style={{ 
                                                    fontSize: "4rem",
                                                    textShadow: "0 2px 10px rgba(0, 0, 0, 0.3)"
                                                }}
                                            >
                                                K
                                            </span>
                                        </div>
                                        
                                        {/* Kawasaki Text */}
                                        <div>
                                            <h1 
                                                className="mb-0 fw-bold"
                                                style={{
                                                    fontSize: "3.5rem",
                                                    color: "#00ff00",
                                                    letterSpacing: "8px",
                                                    textShadow: "0 0 20px rgba(0, 255, 0, 0.5), 0 0 40px rgba(0, 255, 0, 0.3)"
                                                }}
                                            >
                                                KAWASAKI
                                            </h1>
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="mb-4">
                                        <div className="mb-3">
                                            <span 
                                                className="badge px-4 py-2 mb-3"
                                                style={{
                                                    background: "rgba(0, 255, 0, 0.15)",
                                                    border: "2px solid #00ff00",
                                                    color: "#00ff00",
                                                    fontSize: "1rem",
                                                    letterSpacing: "3px"
                                                }}
                                            >
                                                {slide.accentText}
                                            </span>
                                        </div>
                                        <h2 
                                            className="display-4 fw-bold mb-3 text-white"
                                            style={{
                                                textShadow: "0 2px 10px rgba(0, 0, 0, 0.8)"
                                            }}
                                        >
                                            {slide.title}
                                        </h2>
                                        <h3 
                                            className="h4 mb-4 text-white-50 fw-normal"
                                            style={{
                                                textShadow: "0 2px 8px rgba(0, 0, 0, 0.8)"
                                            }}
                                        >
                                            {slide.subtitle}
                                        </h3>
                                        <p 
                                            className="lead text-white-50 mb-5"
                                            style={{
                                                maxWidth: "500px",
                                                lineHeight: "1.8",
                                                textShadow: "0 1px 5px rgba(0, 0, 0, 0.8)"
                                            }}
                                        >
                                            {slide.description}
                                        </p>
                                    </div>

                                    {/* Button Section */}
                                    <div className="d-flex gap-3 flex-wrap">
                                        {slide.id === 3 ? (
                                            <Link href="#motor" className="text-decoration-none">
                                                <Button 
                                                    variant="light" 
                                                    size="lg"
                                                    className="px-5 py-3 fw-semibold border border-success border-3 bg-white"
                                                    style={{
                                                        color: "#0d6e3d",
                                                        boxShadow: "0 4px 20px rgba(0, 255, 0, 0.3)",
                                                        transition: "all 0.3s ease",
                                                        fontSize: "1.1rem"
                                                    }}
                                                >
                                                    Lihat Koleksi Motor
                                                </Button>
                                            </Link>
                                        ) : (
                                            <>
                                                <Link href="#sejarah" className="text-decoration-none">
                                                    <Button 
                                                        variant="light" 
                                                        size="lg"
                                                        className="px-4 py-2 fw-semibold border border-success border-3 bg-white"
                                                        style={{
                                                            color: "#0d6e3d",
                                                            boxShadow: "0 4px 20px rgba(0, 255, 0, 0.3)",
                                                            transition: "all 0.3s ease"
                                                        }}
                                                    >
                                                        Pelajari Sejarah
                                                    </Button>
                                                </Link>
                                                <Link href="#motor" className="text-decoration-none">
                                                    <Button 
                                                        variant="light" 
                                                        size="lg"
                                                        className="px-4 py-2 fw-semibold border border-success border-3 bg-white"
                                                        style={{
                                                            color: "#0d6e3d",
                                                            boxShadow: "0 4px 20px rgba(0, 255, 0, 0.3)",
                                                            transition: "all 0.3s ease"
                                                        }}
                                                    >
                                                        Lihat Koleksi Motor
                                                    </Button>
                                                </Link>
                                            </>
                                        )}
                                    </div>
                                </Col>

                                {/* Right Side - Visual Element */}
                                <Col lg={6} className="d-none d-lg-flex align-items-center justify-content-center position-relative">
                                    {/* Large Accent Number/Text */}
                                    <div 
                                        className="position-absolute"
                                        style={{
                                            fontSize: "20rem",
                                            fontWeight: "900",
                                            color: "rgba(0, 255, 0, 0.08)",
                                            lineHeight: "1",
                                            zIndex: 1,
                                            userSelect: "none"
                                        }}
                                    >
                                        {slide.accentText}
                                    </div>
                                    
                                    {/* Glowing Orbs */}
                                    <div 
                                        className="rounded-circle position-absolute"
                                        style={{
                                            width: "300px",
                                            height: "300px",
                                            background: "radial-gradient(circle, rgba(0, 255, 0, 0.2) 0%, transparent 70%)",
                                            filter: "blur(40px)",
                                            zIndex: 2
                                        }}
                                    />
                                    <div 
                                        className="rounded-circle position-absolute"
                                        style={{
                                            width: "200px",
                                            height: "200px",
                                            background: "radial-gradient(circle, rgba(0, 204, 0, 0.3) 0%, transparent 70%)",
                                            filter: "blur(30px)",
                                            zIndex: 2,
                                            top: "20%",
                                            right: "10%"
                                        }}
                                    />
                                </Col>
                            </Row>
                        </Container>

                        {/* Bottom Reflection Effect */}
                        <div 
                            className="position-absolute bottom-0 w-100"
                            style={{
                                height: "30%",
                                background: "linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 100%)",
                                zIndex: 2,
                                pointerEvents: "none"
                            }}
                        />
                    </div>
                </Carousel.Item>
            ))}
        </Carousel>
    )
}

export default HeroSection;
