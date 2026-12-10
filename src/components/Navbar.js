import { Navbar as BsNavbar, Nav, Container, Badge } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import { useFavorites } from "../hooks/useFavorites";

export function Navbar() {
  const { favoriteIds } = useFavorites();

  return (
    <BsNavbar bg="dark" variant="dark" expand="md">
      <Container>
        <BsNavbar.Brand as={Link} to="/" className="fw-bold">
          <span>🎓</span> Student Management System
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="main-nav" />
        <BsNavbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/students" end>
              Students
            </Nav.Link>
            <Nav.Link as={NavLink} to="/favorites">
              Favorites{" "}
              <Badge pill bg="danger">
                {favoriteIds.length}
              </Badge>
            </Nav.Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}
