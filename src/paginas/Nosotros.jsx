import { Container, Row, Col, Card, Ratio } from 'react-bootstrap'

export default function Nosotros() {
  return (
    <Container as="section" className="py-4">
      <h1 className="section-title">Quiénes somos</h1>
      <p className="text-secondary" style={{ maxWidth: 760 }}>
        Level-Up Gamer es una tienda online chilena dedicada a productos para gamers. No tenemos
        local físico: despachamos a todo el país. Nacimos de una comunidad de jugadores que
        quería precios justos y productos probados por gente que realmente juega.
      </p>

      <Row xs={1} md={3} className="g-3 mt-2">
        <Col>
          <Card className="h-100">
            <Card.Body>
              <Card.Title as="h2" className="h6">Misión</Card.Title>
              <Card.Text className="text-secondary">
                Proporcionar productos de alta calidad para gamers en todo Chile, ofreciendo una
                experiencia de compra única y personalizada.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100">
            <Card.Body>
              <Card.Title as="h2" className="h6">Visión</Card.Title>
              <Card.Text className="text-secondary">
                Ser la tienda online líder en productos para gamers en Chile, reconocida por su
                innovación, servicio al cliente y compromiso con la comunidad.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col>
          <Card className="h-100">
            <Card.Body>
              <Card.Title as="h2" className="h6">Programa LevelUp</Card.Title>
              <Card.Text className="text-secondary">
                Cada compra suma puntos LevelUp. Los estudiantes Duoc tienen un 20% de descuento
                de por vida con su correo institucional.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <section className="mt-5">
        <h2 className="section-title">Desarrolladores</h2>
        <Row xs={1} md={3} className="g-3">
          <Col>
            <Card as="article" className="h-100">
              <Card.Body>
                <Card.Title as="h3" className="h6">Mario Araus</Card.Title>
                <Card.Subtitle className="text-info small mb-2">Desarrollador fullstack</Card.Subtitle>
                <Card.Text className="text-secondary">
                  Estudiante de Duoc UC, ramo Desarrollo Fullstack II. Hizo el frontend en React, el
                  backend en Spring Boot y la base de datos MySQL de la tienda.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </section>

      <section className="mt-5">
        <h2 className="section-title">Nuestro video</h2>
        {/* Ratio de bootstrap mantiene el 16:9 en cualquier pantalla */}
        <div style={{ maxWidth: 760 }}>
          <Ratio aspectRatio="16x9">
            <iframe
              src="https://www.youtube.com/embed/Isa5E1wzvEc"
              title="Video de Level-Up Gamer"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </Ratio>
        </div>
      </section>
    </Container>
  )
}
