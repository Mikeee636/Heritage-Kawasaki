"use client";
import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container, Row, Col, Card, Badge, Button, ListGroup } from 'react-bootstrap';
import { getMotorById } from '../../../data/motors';
import Navbar from '../../../components/navbar';
import Footer from '../../../components/footer';
import NotFound from './not-found';
import 'bootstrap-icons/font/bootstrap-icons.css';

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function MotorDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const motor = getMotorById(resolvedParams.id);

  if (!motor) {
    return <NotFound />;
  }

  return (
    <div>
      <Navbar />
      <main style={{ minHeight: '80vh' }}>
        <Container className="my-5">
          <Link href="/" className="text-decoration-none mb-3 d-inline-block">
            <Button variant="light" className="border border-success border-3 bg-white" style={{ color: '#0d6e3d' }}>← Kembali</Button>
          </Link>
          
          <Row className="mt-4">
            <Col md={6} className="mb-4">
              <div style={{ position: 'relative', width: '100%', height: '500px', borderRadius: '15px', overflow: 'hidden' }}>
                <Image
                  src={motor.image}
                  alt={motor.name}
                  fill
                  style={{ objectFit: 'cover' }}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="rounded"
                />
              </div>
            </Col>
            
            <Col md={6}>
              <Badge bg="primary" className="mb-3">{motor.brand}</Badge>
              <h1 className="display-4 fw-bold mb-3">{motor.name}</h1>
              <h2 className="text-primary mb-4">{formatPrice(motor.price)}</h2>
              
              <p className="lead mb-4">{motor.description}</p>
              
              <Card className="mb-4 shadow-sm">
                <Card.Header className="bg-primary text-white">
                  <h5 className="mb-0">Spesifikasi Teknis</h5>
                </Card.Header>
                <ListGroup variant="flush">
                  <ListGroup.Item>
                    <Row>
                      <Col sm={4}><strong>Engine</strong></Col>
                      <Col sm={8}>{motor.engine}</Col>
                    </Row>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <Row>
                      <Col sm={4}><strong>Power</strong></Col>
                      <Col sm={8}>{motor.power}</Col>
                    </Row>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <Row>
                      <Col sm={4}><strong>Torque</strong></Col>
                      <Col sm={8}>{motor.torque}</Col>
                    </Row>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <Row>
                      <Col sm={4}><strong>Transmission</strong></Col>
                      <Col sm={8}>{motor.transmission}</Col>
                    </Row>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <Row>
                      <Col sm={4}><strong>Fuel Capacity</strong></Col>
                      <Col sm={8}>{motor.fuelCapacity}</Col>
                    </Row>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <Row>
                      <Col sm={4}><strong>Weight</strong></Col>
                      <Col sm={8}>{motor.weight}</Col>
                    </Row>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    <Row>
                      <Col sm={4}><strong>Top Speed</strong></Col>
                      <Col sm={8}>{motor.topSpeed}</Col>
                    </Row>
                  </ListGroup.Item>
                </ListGroup>
              </Card>

              <Card className="shadow-sm">
                <Card.Header className="bg-success text-white">
                  <h5 className="mb-0">Fitur Unggulan</h5>
                </Card.Header>
                <ListGroup variant="flush">
                  {motor.features.map((feature, index) => (
                    <ListGroup.Item key={index}>
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      {feature}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card>

              <div className="mt-4 d-grid gap-2">
                <Button variant="light" size="lg" className="border border-success border-3 bg-white" style={{ color: '#0d6e3d' }}>
                  Hubungi Dealer
                </Button>
                <Button variant="light" size="lg" className="border border-success border-3 bg-white" style={{ color: '#0d6e3d' }}>
                  Test Drive
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </main>
      <Footer />
    </div>
  );
}

