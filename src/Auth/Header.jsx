import React from 'react'
import { Navbar, Nav, Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import { ShoppingCart, Utensils, Clock, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
function Header() {
  return (
    <div>
      <Navbar bg="white" expand="lg" className="shadow-sm sticky-top">
        <Container>
          <Navbar.Brand href="#home" className="fw-bold text-danger d-flex align-items-center">
            <Utensils className="me-2" /> FOODIE-DASH
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link href="/home" className="px-3">Home</Nav.Link>
              <Nav.Link href="/menu" className="px-3">Menu</Nav.Link>
              <Nav.Link href="/category" className="px-3">Category</Nav.Link>
              <Nav.Link href="/card" className="px-3 position-relative">
                <ShoppingCart size={20} />
                <Badge pill bg="danger" className="position-absolute top-0 start-100 translate-middle">0</Badge>
              </Nav.Link>
              <Nav.Link href="#offers" className="px-3">Contact</Nav.Link>
              <Link to='/login'><Button variant="danger" className="ms-lg-3 rounded-pill px-4">Log In</Button></Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header
