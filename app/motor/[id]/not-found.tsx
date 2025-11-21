"use client";
import Link from 'next/link';
import { Container, Button } from 'react-bootstrap';
import Navbar from '../../../components/navbar';
import Footer from '../../../components/footer';

export default function NotFound() {
  return (
    <div>
      <Navbar />
      <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <Container className="text-center py-5">
          <h1 className="display-1 fw-bold">404</h1>
          <h2 className="mb-4">Motor Tidak Ditemukan</h2>
          <p className="lead text-muted mb-4">
            Maaf, motor yang Anda cari tidak ditemukan atau telah dihapus.
          </p>
          <Link href="/">
            <Button variant="light" size="lg" className="border border-success border-3 bg-white" style={{ color: '#0d6e3d' }}>
              Kembali ke Beranda
            </Button>
          </Link>
        </Container>
      </main>
      <Footer />
    </div>
  );
}

