"use client";
import React from "react";
import Navbar from "../components/navbar";
import HeroSection from "../components/herosection";
import WorkSection from "../components/worsection";
import ServiceSection from "../components/servicesectiom";
import ContactSection from "../components/contactsection";
import Footer from "../components/footer";
import { Container, Row, Col } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <HeroSection />
        
        <section className="bg-dark py-5 text-light" id="sejarah">
          <Container>
            <Row className="mb-5">
              <Col md={12} className="text-center">
                <h2 className="display-4 fw-bold mb-3 text-white">Sejarah Kawasaki</h2>
                <p className="lead text-white">
                  Perjalanan Panjang dari Pabrik Kapal Hingga Menjadi Raksasa Motor Sport Dunia
                </p>
              </Col>
            </Row>
            <Row className="align-items-center mb-5">
              <Col md={6} className="mb-4 mb-md-0">
                <div style={{ position: 'relative', height: '400px', borderRadius: '15px', overflow: 'hidden' }}>
                  <Image
                    src="/images/logo.jpg"
                    alt="Kawasaki Logo"
                    fill
                    style={{ objectFit: 'cover' }}
                    className="img-fluid rounded shadow"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </Col>
              <Col md={6}>
                <h3 className="display-6 fw-bold mb-4 text-white">Awal Mula (1896 - 1960)</h3>
                <p className="mb-4 text-white">
                  Kawasaki Heavy Industries didirikan pada tahun 1896 oleh Shozo Kawasaki di Tokyo, Jepang. 
                  Awalnya, perusahaan ini fokus pada pembuatan kapal dan kemudian berkembang ke bidang 
                  pesawat terbang, kereta api, dan konstruksi mesin industri.
                </p>
                <p className="mb-4 text-white">
                  Pada tahun 1960, Kawasaki memulai ekspansi ke industri motor dengan mengakuisisi Meguro Manufacturing, 
                  sebuah produsen motor Jepang. Inilah langkah awal Kawasaki memasuki dunia otomotif dua roda.
                </p>
              </Col>
            </Row>
            <Row className="align-items-center mb-5">
              <Col md={6} className="mb-4 mb-md-0 order-md-2">
                <div style={{ position: 'relative', height: '400px', borderRadius: '15px', overflow: 'hidden', background: 'linear-gradient(135deg, #00ff00 0%, #000000 100%)' }}>
                  <div className="d-flex align-items-center justify-content-center h-100 text-white">
                    <h2 className="display-3 fw-bold">Kawasaki</h2>
                  </div>
                </div>
              </Col>
              <Col md={6} className="order-md-1">
                <h3 className="display-6 fw-bold mb-4 text-white">Era Motor Sport (1960 - Sekarang)</h3>
                <p className="mb-4 text-white">
                  Motor pertama Kawasaki, B8 125cc, diluncurkan pada tahun 1961. Sejak itu, Kawasaki 
                  terus berinovasi dan menciptakan motor-motor legendaris seperti Z1 (1972), Ninja series, 
                  dan berbagai motor sport yang telah memenangkan banyak kejuaraan dunia.
                </p>
                <p className="mb-4 text-white">
                  Kawasaki dikenal dengan teknologi canggihnya seperti Traction Control, Quick Shifter, 
                  dan sistem pengereman ABS. Motor Kawasaki juga terkenal dengan performa tinggi dan 
                  desain yang agresif, menjadikannya favorit para pengendara di seluruh dunia.
                </p>
              </Col>
            </Row>
            <Row>
              <Col md={12} className="text-center">
                <Link href="#motor" className="text-decoration-none">
                  <button
                    className="btn btn-light btn-lg px-5 py-3 fw-bold border border-success border-3 bg-white"
                    style={{
                      color: '#0d6e3d',
                      fontSize: '1.25rem',
                      boxShadow: '0 4px 15px rgba(25, 135, 84, 0.4)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Lihat Koleksi Motor Kawasaki
                  </button>
                </Link>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="bg-dark">
          <WorkSection />
        </section>
        
        <ServiceSection />
        
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}