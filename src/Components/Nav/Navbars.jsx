import React, { useState ,useEffect } from "react";
import { Link } from 'react-router-dom';
import { Navbar, Container, Nav, Modal, Button } from "react-bootstrap";
import "./Nav.css";
import logo from "../../assets/logo career.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faSearch } from "@fortawesome/free-solid-svg-icons";

const Navbars = () => {
  const [showModal, setShowModal] = useState(false);  
  const [isSticky, setIsSticky] = useState(false);  
  const [searchQuery, setSearchQuery] = useState(""); 
 


  const handleClose = () => setShowModal(false); 
  const handleShow = () => setShowModal(true);  
  const handleSearch = () => {
   
 
  };
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) { 
        setIsSticky(true);
      } else {
        setIsSticky(false); 
      }
    };

   
    window.addEventListener("scroll", handleScroll);

   
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div>
      <Navbar expand="lg"  className={`navbar ${isSticky ? "sticky" : ""}`}>
        <Container>
          <Navbar.Brand>
            <img className="logo" src={logo} alt="Logo" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/about">About</Link>
            <Link className="nav-link" to="/employee">Employee</Link>
            <Link className="nav-link" to="/Courses">Courses</Link>
          
              <Link className="nav-link" to="/contact">Contact Us</Link>
              
              {/* <Nav.Link onClick={handleShow}>
                <FontAwesomeIcon icon={faSearch} />
              </Nav.Link> */}
              <Nav.Link>
                <FontAwesomeIcon icon={faPhone} />
                (+02)111 222 333
              </Nav.Link>
              
              <Nav.Link>
                <button><Link className=" nav-link" to="/SignUp">Sign Up</Link></button>
              </Nav.Link>
              <Nav.Link>
                <button style={{ marginLeft: "10px" }}><Link className="nav-link" to="/Login">Login</Link></button>
              </Nav.Link>
             
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      
      {/* <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>search</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input type="text" placeholder=" search here..."autoFocus value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} />
        </Modal.Body>
        <Modal.Footer>
          <Button color="secondary" onClick={handleClose}>
            close
          </Button>
          <Button color="secondary"  onClick={handleSearch}>
            search
          </Button>
        </Modal.Footer>
      </Modal> */}
    </div>
  );
};

export default Navbars;

