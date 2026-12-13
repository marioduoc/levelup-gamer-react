import { Container, Row, Col, Card } from 'react-bootstrap'
import { Link } from 'react-router'
import { articulosBlog, formatearFecha } from '../datos/blog.js'

export default function Blog() {
  return (
    <Container as="section" className="py-4">
      <h1 className="section-title">Blog</h1>
      <Row xs={1} md={3} className="g-4">
        {articulosBlog.map((articulo) => (
          <Col key={articulo.id}>
            {/* stretched-link hace que toda la tarjeta sea clickeable */}
            <Card as="article" className="h-100 position-relative">
              <Card.Img variant="top" src={articulo.imagen} alt={articulo.titulo} className="imagen-blog" />
              <Card.Body className="d-flex flex-column">
                <small className="text-info">{articulo.categoria}</small>
                <Card.Title as="h2" className="h6">
                  <Link to={`/blog/${articulo.id}`} className="stretched-link text-white text-decoration-none">
                    {articulo.titulo}
                  </Link>
                </Card.Title>
                <Card.Text className="text-secondary small">{articulo.resumen}</Card.Text>
                <small className="text-secondary mt-auto">{formatearFecha(articulo.fecha)}</small>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}
