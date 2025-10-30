import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'

const DigitalExperience = () => {
  return (
    <section className='py-5'>
      <Container>
        <Row>
          <Col lg={4}>
            <div>
              <h6 className='text-danger fs-6 fw-medium pb-1' style={{fontFamily: "Poppins"}}>digital experience</h6>
              <h4 className='text-balck fs-3 fw-bold pb-4' style={{fontFamily: "Poppins"}}>Connect people in digital life</h4>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default DigitalExperience