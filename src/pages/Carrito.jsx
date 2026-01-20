import React from 'react'
import { Container, Row, Col, Table, Button, Alert, Card } from 'react-bootstrap'
import { useCart } from '../context/CartContext'
import { Link } from 'react-router-dom'

const Carrito = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
  } = useCart()

  if (cart.length === 0) {
    return (
      <Container className="my-5">
        <Alert variant="info">
          <Alert.Heading>Tu carrito está vacío</Alert.Heading>
          <p>Agrega algunos productos para comenzar a comprar.</p>
          <Link to="/productos">
            <Button variant="primary">Ver Productos</Button>
          </Link>
        </Alert>
      </Container>
    )
  }

  return (
    <Container className="my-5">
      <Row>
        <Col>
          <h1 className="mb-4">Carrito de Compras</h1>
        </Col>
      </Row>

      <Row>
        <Col md={8}>
          <Table responsive striped bordered hover>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: '50px', height: '50px', objectFit: 'cover', marginRight: '10px' }}
                      />
                      {item.name}
                    </div>
                  </td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </Button>
                      <span>{item.quantity}</span>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </Button>
                    </div>
                  </td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          <Button variant="outline-danger" onClick={clearCart}>
            Vaciar Carrito
          </Button>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Header>
              <h5>Resumen del Pedido</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-3">
                <strong>Subtotal:</strong>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <strong>Envío:</strong>
                <span>Gratis</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Total:</strong>
                <strong className="text-primary">
                  ${getTotalPrice().toFixed(2)}
                </strong>
              </div>
              <Button variant="success" className="w-100" size="lg">
                Proceder al Pago
              </Button>
              <Link to="/productos" className="btn btn-outline-secondary w-100 mt-2">
                Seguir Comprando
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default Carrito
