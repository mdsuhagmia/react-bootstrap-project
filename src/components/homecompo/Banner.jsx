import React from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import bg from '../../assets/banner.png'
import bgo from '../../assets/bgo.png'
import bgo1 from '../../assets/bgo1.png'


const Banner = () => {
  return (
    <section style={{backgroundImage: `url(${bg})`, backgroundRepeat: "no-repeat", backgroundSize: "100%", padding: "60px 0", position: "relative"}}>
      <Container className='position-relative'>
        <Row>
          <Col lg={{span: 6, offset: 3}}>
            <h2 className='text-balck fs-1 pb-2 fw-bold text-center' style={{fontFamily: "Poppins, sans-serif",}}>We are a full range design agency</h2>
            <p className='text-center fs-6 text-dark'>Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime.</p>
            <div className='d-flex gap-3 align-items-center mt-4 justify-content-center'>
              <Button variant="danger">Contact us</Button>
              <Button variant="danger">Showcase</Button>
            </div>
          </Col>
        </Row>
        <div style={{position: "absolute", top: "0", left: "0"}}>
          <img src={bgo} alt="object" style={{width: "50%"}} />
        </div>
      </Container>
        <div style={{position: "absolute", bottom: "0", right: "0"}}>
          <img src={bgo1} alt="object" style={{height: "300px"}} />
        </div>
    </section>
  )
}

export default Banner