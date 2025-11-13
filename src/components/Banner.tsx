import { Carousel } from 'react-bootstrap'
import './banner.css'

export default function Banner() {
  return (
    // Слайдер на всю высоту окна, без изменения размеров при перелистывании
    <div className="banner-full">
      <Carousel interval={4000} indicators controls fade>
      <Carousel.Item>
        <img
          className="d-block w-100 banner-img"
          src="https://i.pinimg.com/736x/bc/d3/80/bcd380afb1bad1a701ffbd6ca64476c7.jpg"
          alt="First slide"
          />
          <Carousel.Caption>
            <h3>Hot Deals</h3>
            <p>Save big on popular gadgets</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img
          className="d-block w-100 banner-img"
          src="https://i.pinimg.com/736x/3c/29/35/3c2935fbe81f27707b3a0f61dada7527.jpg"
          alt="Second slide"
        />
          <Carousel.Caption>
            <h3>New Arrivals</h3>
            <p>Check the latest products</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
    </div>
  )
}