import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import one from '../../assets/one.png'
import two from '../../assets/two.png'
import three from '../../assets/three.png'
import four from '../../assets/four.png'
import five from '../../assets/five.png'
import six from '../../assets/six.png'

const Trusted = () => {
  return (
    <section className='py-5'>
      <Container>
        <Row>
          <Col>
            <div>
              <h2 className='w-75 mx-auto text-center fs-1 fw-bold '>Trusted by top global companies And orginizations</h2>
            </div>
          </Col>
        </Row>
        <Row className='pt-4'>
          <Col lg={2}>
            <div>
              <img src={one} alt="" className='w-100' />
            </div>
          </Col>
          <Col lg={2}>
            <div>
              <img src={two} alt="" className='w-100' />
            </div>
          </Col>
          <Col lg={2}>
            <div>
              <img src={three} alt="" className='w-100' />
            </div>
          </Col>
          <Col lg={2}>
            <div>
              <img src={four} alt="" className='w-100' />
            </div>
          </Col>
          <Col lg={2}>
            <div>
              <img src={five} alt="" className='w-100' />
            </div>
          </Col>
          <Col lg={2}>
            <div>
              <img src={six} alt="" className='w-100' />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Trusted