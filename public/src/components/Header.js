import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  return (
    <Navbar expand="lg" className="navbar-custom sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="text-white fw-bold fs-3">
          🎬 Dossy Movie Reviews
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link 
              as={Link} 
              to="/" 
              className={location.pathname === '/' ? 'text-warning fw-bold' : 'text-white'}
            >
              🏠 Dashboard
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/add-movie" 
              className={location.pathname === '/add-movie' ? 'text-warning fw-bold' : 'text-white'}
            >
              ➕ Add Movie
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/my-reviews" 
              className={location.pathname === '/my-reviews' ? 'text-warning fw-bold' : 'text-white'}
            >
              📝 My Reviews
            </Nav.Link>
          </Nav>
          
          <Nav>
            <Nav.Link as={Link} to="/profile" className="text-white">
              👤 Profile
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;