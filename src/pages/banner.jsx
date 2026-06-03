import React from "react";
import { Carousel, Container } from "react-bootstrap";

function Banner() {
  return (

    <>
    
      <Container className="mb-4 mt-4">

        <Carousel>

          <Carousel.Item>

            <img
              className="w-400 d-block"
              src="https://i.pinimg.com/1200x/a3/1c/04/a31c04b036d5b0abe8ed226fd8d45c37.jpg"
              alt=""
              height="500px"
              style={{
                objectFit: 'cover',
                borderRadius: '20px'
              }}
            />

            <Carousel.Caption>
              <h3>First slide label</h3>

              <p>
                Nulla vitae elit libero, a pharetra augue mollis interdum.
              </p>

            </Carousel.Caption>

          </Carousel.Item>

          <Carousel.Item>

            <img
              className="w-100 d-block"
              src="https://img.freepik.com/fotos-premium/variedad-productos-cuidado-piel-incluida-botella-crema_922528-11.jpg"
              alt=""
              height="500px"
              style={{
                objectFit: 'cover',
                borderRadius: '20px'
              }}
            />

            <Carousel.Caption>

              <h3>Second slide label</h3>

              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>

            </Carousel.Caption>

          </Carousel.Item>

          <Carousel.Item>

            <img
              className="w-100 d-block"
              src="https://cdn.shopify.com/s/files/1/0356/9850/7909/files/zeb-Gemini-banner8.jpg?v=1697106712"
              alt=""
              height="500px"
              style={{
                objectFit: 'cover',
                borderRadius: '20px'
              }}
            />

            <Carousel.Caption>

              <h3>Third slide label</h3>

              <p>
                Praesent commodo cursus magna, vel scelerisque nisl consectetur.
              </p>

            </Carousel.Caption>

          </Carousel.Item>

        </Carousel>

      </Container>

    </>

  )
}

export default Banner