"use client";
import Link from 'next/link';
import { Container, Row, Col, Form, Button, InputGroup } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Footer() {
    return(
        <footer id="footer" className="pt-md-5 pb-md-2 py-4 bg-dark text-light">
            <Container>
                <Row>
                    <Col md={4} className="mb-4">
                        <h5 className="mb-3 fw-bold">Kawasaki Heritage</h5>
                        <p className="text-light-emphasis">
                            Pelajari sejarah panjang Kawasaki dan jelajahi koleksi motor legendaris 
                            dengan teknologi canggih dan performa tinggi yang telah terbukti di arena balap dunia.
                        </p>
                        <div className="mt-3">
                            <a href="#" className="me-3 text-light fs-5"><i className="bi bi-facebook"></i></a>
                            <a href="#" className="me-3 text-light fs-5"><i className="bi bi-instagram"></i></a>
                            <a href="#" className="me-3 text-light fs-5"><i className="bi bi-twitter"></i></a>
                            <a href="#" className="text-light fs-5"><i className="bi bi-youtube"></i></a>
                        </div>
                    </Col>

                    <Col md={4} className="mb-4">
                        <h5 className="mb-3 fw-bold">Tautan Cepat</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link href="/" className="text-light-emphasis text-decoration-none">
                                    <i className="bi bi-house-door me-2"></i>Beranda
                                </Link>
                            </li>
                            <li className="mb-2">
                                <Link href="#sejarah" className="text-light-emphasis text-decoration-none">
                                    <i className="bi bi-book me-2"></i>Sejarah
                                </Link>
                            </li>
                            <li className="mb-2">
                                <Link href="#motor" className="text-light-emphasis text-decoration-none">
                                    <i className="bi bi-bicycle me-2"></i>Koleksi Motor
                                </Link>
                            </li>
                            <li className="mb-2">
                                <Link href="#contact" className="text-light-emphasis text-decoration-none">
                                    <i className="bi bi-envelope me-2"></i>Kontak
                                </Link>
                            </li>
                        </ul>
                    </Col>

                    <Col md={4} className="mb-4">
                        <h5 className="mb-3 fw-bold">Newsletter</h5>
                        <p className="text-light-emphasis">
                            Berlangganan newsletter untuk mendapatkan penawaran terbaru dan promo spesial.
                        </p>
                        <Form>
                            <InputGroup className="mb-3">
                                <Form.Control
                                    placeholder="Masukkan email Anda"
                                    aria-label="Email"
                                    className="bg-dark text-light border-secondary"
                                />
                                <Button className="border border-success border-3 bg-white" variant="light" style={{ color: '#0d6e3d' }}>
                                    Subscribe
                                </Button>
                            </InputGroup>
                        </Form>
                        <div className="mt-3">
                            <p className="text-light-emphasis mb-1">
                                <i className="bi bi-telephone me-2"></i>+62 812-3456-7890
                            </p>
                            <p className="text-light-emphasis mb-0">
                                <i className="bi bi-geo-alt me-2"></i>Jl. Motor Raya No. 123, Jakarta
                            </p>
                        </div>
                    </Col>
                </Row>

                <Row className="pt-3 mt-3 border-top border-secondary">
                    <Col className="text-center">
                        <small className="text-light-emphasis">
                            &copy; {new Date().getFullYear()} Kawasaki Heritage. All rights reserved.
                        </small>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
}