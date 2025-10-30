import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../assets/logo.png'
import banner from '../../assets/banner.png'

function Menu() {
  return (
    <>
      <style>
        {`
          .custom_navbar .nav-link:hover {
            color: red;
          }
          .custom_right .nav-link:hover {
            background-color: darkred;
            color: white;
          }
        `}
      </style>
      <Navbar expand="lg" style={{ backgroundImage: `url(${banner})`, backgroundSize: "100%" }} className='custom_navbar'>
        <Container>
          <Navbar.Brand href="/">
            <img src={logo} alt="logo" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto text-black font-monospace" style={{ fontWeight: "bold", }}>
              <Nav.Link href="/">Home</Nav.Link>
              <Nav.Link href="/about">About</Nav.Link>
              <Nav.Link href="#link">Service</Nav.Link>
              <Nav.Link href="#link">Portfolio</Nav.Link>
              <Nav.Link href="#link">Price</Nav.Link>
              <Nav.Link href="#link">Blog</Nav.Link>
            </Nav>
            <Nav className="ms-auto font-monospace custom_right">
              <Nav.Link href="#home" style={{ fontWeight: "bold", backgroundColor: "red", color: "white", borderRadius: "5px", padding: "6px 20px" }}>Contact Us</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default Menu;