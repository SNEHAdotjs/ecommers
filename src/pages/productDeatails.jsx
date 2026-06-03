import React from 'react'
import { Button, Card, Col, Container, Row } from 'react-bootstrap'
import { useNavigate, useParams } from 'react-router-dom'


function ProductDetails({ product ,cart,setCart}) {
const Navigate=useNavigate()
    const { id } = useParams()

    const singleProduct = product.find(
        (product) => product.id === Number(id)
    )
    const addToCart = () => {

        const existingProduct = cart.find(
            (item) => item.id === singleProduct.id
        )

        if (existingProduct) {

            const updateCart = cart.map((item) =>

                item.id === singleProduct.id
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item

            )

            setCart(updateCart)

        } else {

            setCart([
                ...cart,
                {
                    ...singleProduct,
                    quantity: 1
                }
            ])

        }
        Navigate('/Cart')

    }
    return (

        <>
            <Container className='mt-5'>

                <Card className='shadow p-4 border-0'>

                    <Row>

                        <Col md={5}>

                            <Card.Img
                                src={singleProduct.image}
                                style={{
                                    height: '400px',
                                    objectFit: 'cover'
                                }}
                            />

                        </Col>

                        <Col md={7}>
                            <Card.Body>
                                <h2>
                                    {singleProduct.name}
                                </h2>
                                <p>
                                    {singleProduct.description}
                                </p>
                                <h3>
                                    ${singleProduct.price}
                                </h3>
                                <Button variant="dark"
                                    onClick={addToCart}
                                >
                                    add To cart
                                </Button>
                            </Card.Body>

                        </Col>

                    </Row>

                </Card>

            </Container>
        </>
    )
}

export default ProductDetails