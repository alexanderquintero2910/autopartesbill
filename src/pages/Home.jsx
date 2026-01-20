import React from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { products } from '../data/products'

const Home = () => {
  const featuredProducts = products.slice(0, 3)

  return (
    <Container className="my-5">
      <Row className="mb-5">
        <Col>
          <div className="text-center py-5 bg-light rounded">
            <h1 className="display-4 mb-4">🔧 Autopartes Bill</h1>
            <p className="lead mb-4">
              Tu tienda de confianza para repuestos mecánicos de calidad
            </p>
            <Link to="/productos">
              <Button variant="primary" size="lg">
                Ver Productos
              </Button>
            </Link>
          </div>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col>
          <h2 className="text-center mb-4">Productos Destacados</h2>
        </Col>
      </Row>

      <Row className="g-4">
        {featuredProducts.map((product) => (
          <Col key={product.id} md={4}>
            <div className="card h-100 shadow-sm">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text flex-grow-1">{product.description}</p>
                <div className="mt-auto">
                  <h5 className="text-primary mb-3">${product.price.toFixed(2)}</h5>
                  <Link
                    to={`/productos/${product.id}`}
                    className="btn btn-primary w-100"
                  >
                    Ver Detalles
                  </Link>
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>

      <Row className="mt-5">
        <Col md={4} className="text-center mb-3">
          <div className="p-4 bg-light rounded">
            <h3>🚚 Envío Rápido</h3>
            <p>Envíos a todo el país en 24-48 horas</p>
          </div>
        </Col>
        <Col md={4} className="text-center mb-3">
          <div className="p-4 bg-light rounded">
            <h3>✅ Calidad Garantizada</h3>
            <p>Productos de las mejores marcas</p>
          </div>
        </Col>
        <Col md={4} className="text-center mb-3">
          <div className="p-4 bg-light rounded">
            <h3>💳 Pagos Seguros</h3>
            <p>Múltiples métodos de pago disponibles</p>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default Home
