import { Container, Nav, Navbar } from "react-bootstrap"
import { Link } from "react-router-dom";
import "./Header.css"

const Header=()=>{
    return(
        <>
        
        <Navbar bg="primary" variant="dark">

            <Container>
                <Navbar.Brand to="/"><strong>Employe management System</strong></Navbar.Brand>
                <Nav className="ml-auto">
                    <Nav.Link as={Link} to="/" className="nav-link">Employe</Nav.Link>
                    <Nav.Link as={Link} to="/Employe" className="nav-link">post employe</Nav.Link>
                    
                </Nav>
                  
            </Container>

        </Navbar>


        </>
    )
}

export default Header;