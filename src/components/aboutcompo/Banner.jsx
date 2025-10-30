import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import banner from '../../assets/banner.png'
import { IoIosArrowForward } from 'react-icons/io'

const Banner = () => {
  return (
    <section className='py-5' style={{backgroundImage: `url(${banner})`}}>
      <Container>
        <Row>
          <Col lg={{span: 5, offset: 1}}>
            <div>
              <a className='text-decoration-none text-black' href="/">Home</a> 
              <IoIosArrowForward />
              <a className='text-decoration-none text-black' href="/about">About Us</a>
              <h1 className='pt-3 fs-1 fw-bold' style={{fontFamily: "poppins"}}>Know more about innovate</h1>
            </div>
          </Col>
          <Col lg={{span: 5, offset: 0}}>
            <div className='pt-5'>
              <h1 className='fs-6 fw-normal text-gray' style={{fontFamily: "nunito", lineHeight: "30px", borderLeft: "2px solid black", paddingLeft: "20px"}}>With over 25 years of experience, we have crafted thousands of strategic discovery process that enables us to peel back the layers which enable us to understand, connect, represent and dominate your market.</h1>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Banner