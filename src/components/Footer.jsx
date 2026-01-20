import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'

const Footer = () => {
  return (
    <footer className="bg-dark text-light mt-5 py-4">
      <Container>
        <Row>
          <Col md={6}>
            <h5>Autopartes Bill</h5>
            <p>Tu tienda de confianza para repuestos mecánicos de calidad.</p>
          </Col>
          <Col md={6} className="text-md-end">
            <p>&copy; 2024 Autopartes Bill. Todos los derechos reservados.</p>
            <p>
              <small>Teléfono: +1 (555) 123-4567</small>
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer
