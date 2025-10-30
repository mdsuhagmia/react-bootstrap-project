import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import logo2 from '../../assets/logo2.png'
import { FaGoogle, FaInstagram, FaLinkedin, FaPaperPlane, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <>
      <style>
        {`
         .custom_ankor li a:hover{
          color: #ffffffc1 !important;
         }
      `}
      </style>
      <section style={{ backgroundColor: "#30344E", paddingTop: "70px" }}>
        <Container>
          <Row className='pb-5'>
            <Col lg={3}>
              <div>
                <img src={logo2} alt="" />
                <p className='text-white fs-6 pt-4 pb-2'>Build a modern and creative website with Innovate.</p>
                <div className='d-flex gap-3 align-items-center footer_icon'>
                  <FaGoogle style={{ color: "black", backgroundColor: "white", fontSize: "30px", padding: "5px 5px", borderRadius: "50%", cursor: "pointer" }} />
                  <FaTwitter style={{ color: "black", backgroundColor: "white", fontSize: "30px", padding: "5px 5px", borderRadius: "50%", cursor: "pointer" }} />
                  <FaInstagram style={{ color: "black", backgroundColor: "white", fontSize: "30px", padding: "5px 5px", borderRadius: "50%", cursor: "pointer" }} />
                  <FaLinkedin style={{ color: "black", backgroundColor: "white", fontSize: "30px", padding: "5px 5px", borderRadius: "50%", cursor: "pointer" }} />
                </div>
              </div>
            </Col>
            <Col lg={{ span: 2, offset: 0 }}>
              <div className=''>
                <h3 className='text-primary pb-3 fs-4'>Product</h3>
                <ul className='text-white list-unstyled fs-6 font-monospace custom_ankor'>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Landingpages</a>
                  </li>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Pricing</a>
                  </li>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Benefits</a>
                  </li>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Features</a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col lg={2}>
              <div className=''>
                <h3 className='text-primary pb-3 fs-4'>Company</h3>
                <ul className='text-white list-unstyled fs-6 font-monospace custom_ankor'>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">About</a>
                  </li>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Privacy Policy</a>
                  </li>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Conditions</a>
                  </li>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Partners</a>
                  </li>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Contact</a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col lg={2}>
              <div className=''>
                <h3 className='text-primary pb-3 fs-4'>Resources</h3>
                <ul className='text-white list-unstyled fs-6 font-monospace custom_ankor'>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Guides and resources</a>
                  </li>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Blog</a>
                  </li>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Tools</a>
                  </li>
                  <li className='pb-2'>
                    <a className='text-decoration-none text-white' href="#">Support</a>
                  </li>
                </ul>
              </div>
            </Col>
            <Col lg={3}>
              <div>
                <h3 className='text-primary pb-3 fs-4'>Get Latest Updates</h3>
                <p className='text-white fs-6 pb-2'>Subscribe to our newsletter and get many interesting things every week</p>
                <div className='position-relative'>
                  <input type="text" style={{backgroundColor: "#F5F6FA", color: "blue", padding: "10px 20px", fontFamily: "sans-serif", border: "none", outline: "none", borderRadius: "5px"}}  placeholder='Your Email Address'/>
                  <FaPaperPlane style={{position: "absolute", right: "-10px", top: "50%", transform: "translateY(-50%)", backgroundColor: "#FD5F36", color: "white", padding: "8px", fontSize: "30px", borderRadius: "5px", cursor: "pointer"}} />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
          <div style={{borderTop: "1px solid #D2D2D2",}}>
            <div>
              <div className='mt-4 pb-1'>
                <p className='text-white fs-6 text-center'>© 2020 Innovate - All Right Reserved</p>
              </div>
            </div>
          </div>
      </section>
    </>
  )
}

export default Footer