import React from 'react'
import { Container, Row, Col, Button, Badge, Alert } from 'react-bootstrap'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'

const ProductoDetalle = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const product = products.find((p) => p.id === parseInt(id))

  if (!product) {
    return (
      <Container className="my-5">
        <Alert variant="danger">
          <Alert.Heading>Producto no encontrado</Alert.Heading>
          <p>El producto que buscas no existe.</p>
          <Link to="/productos">
            <Button variant="primary">Volver a Productos</Button>
          </Link>
        </Alert>
      </Container>
    )
  }

  const handleAddToCart = () => {
    addToCart(product)
    navigate('/carrito')
  }

  return (
    <Container className="my-5">
      <Row>
        <Col md={6}>
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded shadow"
          />
        </Col>
        <Col md={6}>
          <Badge bg="secondary" className="mb-2">
            {product.category}
          </Badge>
          <h1 className="mb-3">{product.name}</h1>
          <h2 className="text-primary mb-4">${product.price.toFixed(2)}</h2>
          <p className="lead mb-4">{product.description}</p>
          
          <div className="mb-4">
            <strong>Stock disponible:</strong> {product.stock} unidades
          </div>

          <div className="d-grid gap-2">
            <Button variant="success" size="lg" onClick={handleAddToCart}>
              Agregar al Carrito
            </Button>
            <Link to="/productos">
              <Button variant="outline-secondary" className="w-100">
                Volver a Productos
              </Button>
            </Link>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default ProductoDetalle
