"use client";
import { useState } from 'react';
import Image from 'next/image';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Motor } from '../data/motors';
import 'bootstrap-icons/font/bootstrap-icons.css';

interface MotorDetailModalProps {
  motor: Motor | null;
  show: boolean;
  onHide: () => void;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
}

export default function MotorDetailModal({ motor, show, onHide }: MotorDetailModalProps) {
  if (!motor) return null;

  return (
    <Modal
      show={show}
      onHide={onHide}
      size="lg"
      centered
      className="motor-detail-modal"
    >
      <Modal.Header closeButton className="bg-dark text-light border-secondary">
        <Modal.Title className="d-flex align-items-center gap-2">
          <Badge bg="primary">{motor.brand}</Badge>
          <span>{motor.name}</span>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="bg-dark text-light" style={{ maxHeight: '80vh', overflowY: 'auto' }}>
        <Row>
          <Col md={6} className="mb-4">
            <div style={{ position: 'relative', width: '100%', height: '300px', borderRadius: '10px', overflow: 'hidden' }}>
              <Image
                src={motor.image}
                alt={motor.name}
                fill
                style={{ objectFit: 'cover' }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </Col>
          
          <Col md={6}>
            <h2 className="text-primary mb-3">{formatPrice(motor.price)}</h2>
            <p className="lead text-white mb-4">{motor.description}</p>
          </Col>
        </Row>

        <Row className="mt-3">
          <Col md={6}>
            <Card className="mb-3 shadow-sm bg-secondary bg-opacity-25 border-secondary">
              <Card.Header className="bg-primary text-white">
                <h5 className="mb-0">Spesifikasi Teknis</h5>
              </Card.Header>
              <ListGroup variant="flush" className="bg-transparent">
                <ListGroup.Item className="bg-transparent border-secondary">
                  <Row>
                    <Col sm={5} className="text-secondary text-uppercase fw-semibold">Engine</Col>
                    <Col sm={7} className="text-white fw-semibold">{motor.engine}</Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item className="bg-transparent border-secondary">
                  <Row>
                    <Col sm={5} className="text-secondary text-uppercase fw-semibold">Power</Col>
                    <Col sm={7} className="text-white fw-semibold">{motor.power}</Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item className="bg-transparent border-secondary">
                  <Row>
                    <Col sm={5} className="text-secondary text-uppercase fw-semibold">Torque</Col>
                    <Col sm={7} className="text-white fw-semibold">{motor.torque}</Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item className="bg-transparent border-secondary">
                  <Row>
                    <Col sm={5} className="text-secondary text-uppercase fw-semibold">Transmission</Col>
                    <Col sm={7} className="text-white fw-semibold">{motor.transmission}</Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item className="bg-transparent border-secondary">
                  <Row>
                    <Col sm={5} className="text-secondary text-uppercase fw-semibold">Fuel Capacity</Col>
                    <Col sm={7} className="text-white fw-semibold">{motor.fuelCapacity}</Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item className="bg-transparent border-secondary">
                  <Row>
                    <Col sm={5} className="text-secondary text-uppercase fw-semibold">Weight</Col>
                    <Col sm={7} className="text-white fw-semibold">{motor.weight}</Col>
                  </Row>
                </ListGroup.Item>
                <ListGroup.Item className="bg-transparent border-secondary">
                  <Row>
                    <Col sm={5} className="text-secondary text-uppercase fw-semibold">Top Speed</Col>
                    <Col sm={7} className="text-white fw-semibold">{motor.topSpeed}</Col>
                  </Row>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>

          <Col md={6}>
            <Card className="shadow-sm bg-secondary bg-opacity-25 border-secondary">
              <Card.Header className="bg-success text-white">
                <h5 className="mb-0">Fitur Unggulan</h5>
              </Card.Header>
              <ListGroup variant="flush" className="bg-transparent">
                {motor.features.map((feature, index) => (
                  <ListGroup.Item key={index} className="bg-transparent text-light border-secondary">
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    {feature}
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card>
          </Col>
        </Row>
      </Modal.Body>
      <Modal.Footer className="bg-dark border-secondary">
        <Button
          variant="light"
          onClick={onHide}
          className="ms-auto border border-success border-3 bg-white"
          style={{ color: '#0d6e3d' }}
        >
          Tutup
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

