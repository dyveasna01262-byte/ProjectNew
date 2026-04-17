import React from 'react'
import { Navbar, Nav, Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import { ShoppingCart, Utensils, Clock, Star } from 'lucide-react';
function Footer() {
  return (
    <div>
      <footer className="bg-dark text-white py-5">
        <Container>
          <Row>
            <Col md={4} className="mb-4">
              <h5 className="fw-bold text-danger mb-3">FOODIE-DASH</h5>
              <p className="text-secondary">Making delicious food accessible to everyone, anywhere.</p>
            </Col>
            <Col md={4} className="mb-4 text-center">
              <h6>Quick Links</h6>
              <ul className="list-unstyled text-secondary">
                <li>About Us</li>
                <li>Partner with us</li>
                <li>Privacy Policy</li>
              </ul>
            </Col>
            <Col md={4} className="mb-4 text-end">
              <h6>Download Our App</h6>
              <div className="d-flex justify-content-end gap-2 mt-3">
                <Button variant="outline-light" size="sm">App Store</Button>
                <Button variant="outline-light" size="sm">Google Play</Button>
              </div>
            </Col>
          </Row>
        </Container>
      </footer>
    </div>
  )
}

export default Footer
