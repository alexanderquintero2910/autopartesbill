import React, { useState } from 'react'
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap'

const Contacto = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [showAlert, setShowAlert] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setShowAlert(true)
    setFormData({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setShowAlert(false), 5000)
  }

  return (
    <Container className="my-5">
      <Row>
        <Col md={8} className="mx-auto">
          <h1 className="text-center mb-4">Contacto</h1>
          
          {showAlert && (
            <Alert variant="success" dismissible onClose={() => setShowAlert(false)}>
              ¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre Completo</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Teléfono</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Mensaje</Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit" size="lg" className="w-100">
              Enviar Mensaje
            </Button>
          </Form>

          <Row className="mt-5">
            <Col md={6} className="text-center mb-3">
              <h5>📍 Dirección</h5>
              <p>123 Calle Principal<br />Ciudad, Estado 12345</p>
            </Col>
            <Col md={6} className="text-center mb-3">
              <h5>📞 Teléfono</h5>
              <p>+1 (555) 123-4567</p>
              <h5>✉️ Email</h5>
              <p>contacto@autopartesbill.com</p>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  )
}

export default Contacto
