import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

function Header() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="py-3">

      <Container>

        <Navbar.Brand>
          Ecommerce
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="ms-auto align-items-center gap-3">
        
            <Nav.Link as={Link}to='/'>Home</Nav.Link>
            <Nav.Link as={Link}to='/about'>about</Nav.Link>
            <Nav.Link as={Link}to='/contact'>contact</Nav.Link>
            <Nav.Link as={Link}to='Register'>Register</Nav.Link>
            <Nav.Link as={Link}to='/Login'>Login</Nav.Link>
            <Nav.Link as={Link}to='/products'>Product</Nav.Link>
            

            
          </Nav>

        </Navbar.Collapse>

      </Container>

    </Navbar>
  );
}

export default Header;