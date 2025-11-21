"use client";
import { useState } from 'react';
import Image from 'next/image';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { Motor } from '../data/motors';
import MotorDetailModal from './MotorDetailModal';

interface MotorCardProps {
  motor: Motor;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
}

export default function MotorCard({ motor }: MotorCardProps) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Card
        className="h-100 shadow-lg border border-secondary bg-dark text-light rounded-4"
        style={{ transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}
      >
        <div style={{ position: 'relative', height: '250px', overflow: 'hidden' }}>
          <Image
            src={motor.image}
            alt={motor.name}
            fill
            style={{ objectFit: 'cover' }}
            className="card-img-top"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <Card.Body className="d-flex flex-column bg-dark">
          <div className="mb-2">
            <span className="badge bg-success text-white fw-semibold">
              {motor.brand}
            </span>
          </div>
          <Card.Title className="h4 mb-3 text-white">{motor.name}</Card.Title>
          
          <div className="mb-3 flex-grow-1">
            <div className="mb-2">
              <small className="text-secondary text-uppercase fw-semibold d-block">Engine</small>
              <strong className="text-success">{motor.engine.split(',')[0]}</strong>
            </div>
            <div className="mb-2">
              <small className="text-secondary text-uppercase fw-semibold d-block">Power</small>
              <strong className="text-success">{motor.power}</strong>
            </div>
            <div className="mb-2">
              <small className="text-secondary text-uppercase fw-semibold d-block">Top Speed</small>
              <strong className="text-success">{motor.topSpeed}</strong>
            </div>
          </div>
          
          <div className="mt-auto">
            <div className="mb-3">
              <h5 className="text-primary mb-0">{formatPrice(motor.price)}</h5>
            </div>
            <Button 
              variant="light" 
              className="w-100 border border-success border-3 bg-white"
              style={{ color: '#0d6e3d' }}
              onClick={() => setShowModal(true)}
            >
              Lihat Detail
            </Button>
          </div>
        </Card.Body>
      </Card>
      
      <MotorDetailModal 
        motor={motor}
        show={showModal}
        onHide={() => setShowModal(false)}
      />
    </>
  );
}

