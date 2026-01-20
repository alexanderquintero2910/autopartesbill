import React from 'react'
import { Card, Button, Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
  }

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={product.image}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.name}</Card.Title>
        <Badge bg="secondary" className="mb-2">
          {product.category}
        </Badge>
        <Card.Text className="flex-grow-1">{product.description}</Card.Text>
        <div className="mt-auto">
          <h5 className="text-primary mb-3">${product.price.toFixed(2)}</h5>
          <div className="d-grid gap-2">
            <Link to={`/productos/${product.id}`} className="btn btn-outline-primary">
              Ver Detalles
            </Link>
            <Button variant="success" onClick={handleAddToCart}>
              Agregar al Carrito
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  )
}

export default ProductCard
