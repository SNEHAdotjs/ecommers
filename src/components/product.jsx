import React from 'react'
import { Button, Card, Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Products({ product }) {
  return (
    <>
      <Container className="mt-5">

        <h1 className="text-center mb-5">Our Products</h1>

        <Row>

          {
            product.map((product) => (

              <Col
                lg={4}
                md={6}
                sm={12}
                className="mb-4"
                key={product.id}
              >

                <Card className="h-100">

                  <Card.Img
                    variant="top"
                    src={product.image}
                    style={{ width: "100%", height: "300px", objectFit: "cover" }}
                  />

                  <Card.Body>

                    <Card.Title>
                      {product.name}
                    </Card.Title>

                    <Card.Text>
                      {product.description}
                    </Card.Text>

                    <h5>₹{product.price}</h5>
                    <Link to={`/viewmore/${product.id}`}>
                      <Button>view product</Button>
                    </Link>

                  </Card.Body>

                </Card>

              </Col>

            ))
          }

        </Row>

      </Container>
    </>
  )
}

export default Products