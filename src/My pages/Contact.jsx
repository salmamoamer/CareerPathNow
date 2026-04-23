import React from "react";
import './Contact.css'

import { useState } from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Row from "react-bootstrap/Row";
import facebook from '../assets/facebook.jpg'
import twitter from '../assets/twitter (1).jpg'
import linkedin from '../assets/linkedin.jpg'


import Banner from "../Components/Banner/Banner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faGlobe, faMap } from "@fortawesome/free-solid-svg-icons";
const Contact = () => {
  const [validated, setValidated] = useState(false);

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
  };
  return (
    <>
      <Banner title="Contact-Us" smtitle="Contact" />
      <section className="contact-us bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6">
              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Row className="mb-3">
                  <Form.Group as={Col} md="4" controlId="validationCustom01">
                    <Form.Label>First name</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      placeholder="First name"
                    />
                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                  </Form.Group>
                  <Form.Group as={Col} md="4" controlId="validationCustom02">
                    <Form.Label>Last name</Form.Label>
                    <Form.Control
                      required
                      type="text"
                      placeholder="Last name"
                    />
                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                  </Form.Group>
                  <Form.Group
                    as={Col}
                    md="4"
                    controlId="validationCustomUsername"
                  >
                    <Form.Label>Email</Form.Label>
                    <InputGroup hasValidation>
                      <InputGroup.Text id="inputGroupPrepend">
                        @
                      </InputGroup.Text>
                      <Form.Control
                        type="text"
                        placeholder="Email"
                        aria-describedby="inputGroupPrepend"
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter your email.
                      </Form.Control.Feedback>
                    </InputGroup>
                  </Form.Group>
                  <Form.Group
                    as={Col}
                    md="4"
                    controlId="validationCustomUsername"
                  >
                    <Form.Label>Phone no</Form.Label>
                    <InputGroup hasValidation>
                      
                      <Form.Control
                        type="number"
                        placeholder="phone no"
                        aria-describedby="inputGroupPrepend"
                        required
                      />
                      <Form.Control.Feedback type="invalid">
                        Please enter your number.
                      </Form.Control.Feedback>
                    </InputGroup>
                  </Form.Group>
                </Row>

                <Row className="mb-3">
                  <Form.Group as={Col} md="6" controlId="validationCustom03">
                    <Form.Label>City</Form.Label>
                    <Form.Control type="text" placeholder="City" required />
                    <Form.Control.Feedback type="invalid">
                      Please provide a valid city.
                    </Form.Control.Feedback>
                  </Form.Group>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Check
                    required
                    label="Agree to terms and conditions"
                    feedback="You must agree before submitting."
                    feedbackType="invalid"
                  />
                </Form.Group>

                <Button type="submit">Submit form</Button>
              </Form>
            </div>
            <div className="col-lg-6 col-md-6">
            <div className="right-side">
              <div className="overlay">
                <h3 className="text-white"> Contact us for any information</h3>
                <li className="text-white"> <FontAwesomeIcon icon={faMap}/> Location </li>
                <hr  className="text-white"/>
                <p  className="text-white">street.90,maadi,CAIRO</p>
                <li className="text-white"> <FontAwesomeIcon icon={faEnvelope}/> Email&Phone </li>
                <hr  className="text-white"/>
                <p  className="text-white">CPN@gmail.com</p>
                <p  className="text-white">+020111222333</p>
                <hr  className="text-white"/>
                <li className="text-white"> <FontAwesomeIcon icon={faGlobe}/> Follow-Us </li>
                <hr  className="text-white"/>
                <ul className="d-flex gap-3"> 
               <li><a href="#"><img src={facebook} style={{width:'30px',height:'30px'}}/></a></li>
               <li><a href="#"><img src={twitter} style={{width:'30px',height:'30px'}}/></a></li>
               <li><a href="#"><img src={linkedin} style={{width:'30px',height:'30px'}}/></a></li>
               
                </ul>


              </div>

            </div>
            </div>
            

          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
