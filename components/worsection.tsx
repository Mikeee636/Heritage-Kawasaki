"use client";
import {Container, Row, Col} from 'react-bootstrap';
import { motors } from '../data/motors';
import MotorCard from './MotorCard';
import 'bootstrap-icons/font/bootstrap-icons.css';

function WorkSection() {
  return (
    <Container className="py-5" id="motor">
      <Row className="mb-5">
        <Col md={12} className="text-center">
          <h2 className="display-4 fw-bold mb-3 text-white">Koleksi Motor Kawasaki</h2>
          <p className="lead text-white">
            Jelajahi koleksi motor legendaris Kawasaki dengan spesifikasi lengkap, performa tinggi, dan teknologi terkini. 
            Setiap motor mencerminkan warisan teknologi dan inovasi Kawasaki selama puluhan tahun.
          </p>
        </Col>
      </Row>
      
      {/* Horizontal Scroll Container */}
      <div className="position-relative overflow-auto pb-4 mb-4">
        <div className="d-flex gap-4 pb-2" style={{ minWidth: 'max-content' }}>
          {motors.map((motor) => (
            <div 
              key={motor.id} 
              style={{
                minWidth: '300px',
                maxWidth: '300px',
                flexShrink: 0
              }}
            >
              <MotorCard motor={motor} />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="text-center mt-3">
        <small className="text-white-50">
          <i className="bi bi-arrows-horizontal me-2"></i>
          Geser ke kanan untuk melihat lebih banyak motor
        </small>
      </div>
    </Container>
  );
}

export default WorkSection;