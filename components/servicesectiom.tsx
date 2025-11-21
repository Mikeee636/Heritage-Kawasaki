"use client";
import {Container, Row, Col} from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';

function ServiceSection() {
    const features = [
        {
            title: "Performa Tinggi",
            description: "Engine yang powerful dengan teknologi high-performance untuk pengalaman berkendara yang tak terlupakan."
        },
        {
            title: "Teknologi Racing",
            description: "Teknologi yang diambil langsung dari arena balap dunia seperti Traction Control dan Quick Shifter."
        },
        {
            title: "Safety First",
            description: "Sistem pengereman ABS dan teknologi keamanan terkini untuk melindungi pengendara."
        },
        {
            title: "Warisan Prestasi",
            description: "Teknologi yang telah terbukti memenangkan berbagai kejuaraan dunia MotoGP dan World Superbike."
        },
        {
            title: "Kualitas Premium",
            description: "Setiap motor diproduksi dengan standar kualitas tertinggi dan material premium."
        },
        {
            title: "Desain Legendaris",
            description: "Desain ikonik dan agresif yang menjadi ciri khas motor Kawasaki sejak puluhan tahun."
        }
    ];

    return (
        <section id="features" className="py-5 bg-dark">
            <Container>
                <Row className="mb-5">
                    <Col md={12} className="text-center">
                        <h2 className="display-4 fw-bold mb-3 text-white">Keunggulan Kawasaki</h2>
                        <p className="lead text-white">
                            Teknologi canggih dan inovasi yang membedakan motor Kawasaki dari yang lain
                        </p>
                    </Col>
                </Row>
                <Row>
                    {features.map((feature, index) => (
                        <Col key={index} md={4} className="mb-4">
                            <div className="text-center p-4 h-100 border border-secondary rounded-4 bg-dark bg-opacity-50 shadow-sm">
                            <span className="display-4 text-primary fw-bold">{feature.icon}</span>
                                <h4 className="mt-3 mb-3 text-white">{feature.title}</h4>
                                <p className="text-white">{feature.description}</p>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
}

export default ServiceSection;