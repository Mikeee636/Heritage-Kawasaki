'use client'
import Link from 'next/link';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function NavbarComponent() {
    return (
        <Navbar expand="lg" className="bg-dark" variant="dark" sticky="top">
            <Container>
                <Navbar.Brand as={Link} href="/" className="fw-bold">
                    Kawasaki Heritage
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} href="/">Beranda</Nav.Link>
                        <Nav.Link as={Link} href="#sejarah">Sejarah</Nav.Link>
                        <Nav.Link as={Link} href="#motor">Koleksi Motor</Nav.Link>
                        <Nav.Link as={Link} href="#contact">Kontak</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default NavbarComponent;

