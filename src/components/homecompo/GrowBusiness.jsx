import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import business from '../../assets/business.png'
import business1 from '../../assets/business1.png'
import business2 from '../../assets/business2.png'

const GrowBusiness = () => {
  return (
    <section className='py-5'>
      <Container>
        <Row>
          <Col lg={4}> 
            <div className='shadow px-3 py-4 rounded bg-white'>
              <img src={business} alt="" className='pb-3' />
              <h2 className='text-balck fs-5 pb-1 fw-bold'>Grow your business</h2>
              <p className='text-gray fs-6 fw-medium'>Nam libero tempore, cum soluta nobis est eligendi optio cumque </p>
            </div>
          </Col>
          <Col lg={4}> 
            <div className='shadow px-3 py-4 rounded bg-white'>
              <img src={business1} alt="" className='pb-3' />
              <h2 className='text-balck fs-5 pb-1 fw-bold'>Digital marketing</h2>
              <p className='text-gray fs-6 fw-medium'>Nam libero tempore, cum soluta nobis est eligendi optio cumque </p>
            </div>
          </Col>
          <Col lg={4}> 
            <div className='shadow px-3 py-4 rounded bg-white'>
              <img src={business2} alt="" className='pb-3' />
              <h2 className='text-balck fs-5 pb-1 fw-bold'>Search engine optimization</h2>
              <p className='text-gray fs-6 fw-medium'>Nam libero tempore, cum soluta nobis est eligendi optio cumque </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default GrowBusiness