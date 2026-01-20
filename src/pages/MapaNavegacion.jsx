import React from 'react'
import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const MapaNavegacion = () => {
  const navigationMap = [
    {
      page: 'Inicio',
      path: '/',
      description: 'Página principal con productos destacados e información general',
      children: []
    },
    {
      page: 'Productos',
      path: '/productos',
      description: 'Catálogo completo de autopartes con filtros por categoría y búsqueda',
      children: [
        {
          page: 'Detalle de Producto',
          path: '/productos/:id',
          description: 'Vista detallada de cada producto con opción de agregar al carrito'
        }
      ]
    },
    {
      page: 'Carrito',
      path: '/carrito',
      description: 'Gestión del carrito de compras con resumen de pedido',
      children: []
    },
    {
      page: 'Contacto',
      path: '/contacto',
      description: 'Formulario de contacto e información de la empresa',
      children: []
    },
    {
      page: 'Mapa de Navegación',
      path: '/mapa-navegacion',
      description: 'Esta página - mapa visual de la estructura del sitio',
      children: []
    }
  ]

  return (
    <Container className="my-5">
      <Row>
        <Col>
          <h1 className="text-center mb-4">Mapa de Navegación</h1>
          <p className="text-center lead mb-5">
            Estructura completa del sitio web de Autopartes Bill
          </p>
        </Col>
      </Row>

      <Row className="g-4">
        {navigationMap.map((item, index) => (
          <Col key={index} md={6} lg={4}>
            <Card className="h-100 shadow-sm">
              <Card.Header className="bg-primary text-white">
                <h5 className="mb-0">
                  <Link to={item.path} className="text-white text-decoration-none">
                    {item.page}
                  </Link>
                </h5>
              </Card.Header>
              <Card.Body>
                <p className="text-muted">{item.description}</p>
                <p className="mb-2">
                  <strong>Ruta:</strong> <code>{item.path}</code>
                </p>
                {item.children && item.children.length > 0 && (
                  <div>
                    <strong>Subpáginas:</strong>
                    <ListGroup variant="flush" className="mt-2">
                      {item.children.map((child, childIndex) => (
                        <ListGroup.Item key={childIndex}>
                          <div>
                            <Link to={child.path.replace(':id', '1')} className="text-decoration-none">
                              {child.page}
                            </Link>
                          </div>
                          <small className="text-muted">{child.description}</small>
                          <div>
                            <code className="small">{child.path}</code>
                          </div>
                        </ListGroup.Item>
                      ))}
                    </ListGroup>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Row className="mt-5">
        <Col>
          <Card className="bg-light">
            <Card.Body>
              <h4 className="mb-3">Estructura de Navegación</h4>
              <div className="ms-4">
                <ul className="list-unstyled">
                  {navigationMap.map((item, index) => (
                    <li key={index} className="mb-2">
                      <strong>→ {item.page}</strong> ({item.path})
                      {item.children && item.children.length > 0 && (
                        <ul className="mt-2">
                          {item.children.map((child, childIndex) => (
                            <li key={childIndex} className="text-muted">
                              └─ {child.page} ({child.path})
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default MapaNavegacion
