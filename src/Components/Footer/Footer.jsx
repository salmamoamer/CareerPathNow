import React from "react";
import "./Footer.css";
import Flogo from "../../assets/logo career.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import facebook from "../../assets/facebook.jpg";
import twitter from "../../assets/twitter (1).jpg";
import linkedin from "../../assets/linkedin.jpg";
import instagram from "../../assets/download.jpg";

const Footer = () => {
  return (
    <footer>
      <div className=" container  ">
        <div className="row">
          <div className="col-md-3 col-sm-6  text-center text-md-start">
            <img className="footerlogo" src={Flogo} />
            <p className="text">
              Jobs is the largest talent platform for career development and
              recruitment.
            </p>
            <div className="footer-contact d-flex gap-3">
              <div className="footer-icon ">
                <FontAwesomeIcon icon={faPhone} />
              </div>
              <div className="footer-text  ">
                <h4>contact us</h4>
                <h5>+02 0111 222 333</h5>
              </div>
            </div>
          </div>
          <div className="  footerLink col-md-3 col-sm-6 text-center text-md-start">
            <h2>Quick Links</h2>
            <ul>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Blogs</a>
              </li>
              <li>
                <a href="#">Services</a>
              </li>
              <li>
                <a href="#">our team</a>
              </li>
            </ul>
          </div>
          <div className=" footerLink col-md-3 col-sm-6 text-center text-md-start">
            <h4>Quick Find Vacancy Based On</h4>
            <ul>
              <li>
                <a href="#">Help Center</a>
              </li>
              <li>
                <a href="#">Job Location</a>
              </li>
              <li>
                <a href="#">Company Name</a>
              </li>
            </ul>
          </div>
          <div className=" footerLink col-md-3 col-sm-6 text-center text-md-start">
            <h4>Subscribe Our Newsletter</h4>
            <p>
              Get the freshest job news and articles delivered to your inbox
              every week.
            </p>
            <form>
              <input type="email" placeholder="email address" />
              <button type="submit">Submit Now</button>
            </form>
            <ul className="social d-flex gap-5 m-3 text-center text-md-start">
              <li>
                <a href="#">
                  <img
                    src={facebook}
                    style={{ width: "30px", height: "30px" }}
                  />
                </a>
              </li>
              <li>
                <a href="#">
                  <img
                    src={twitter}
                    style={{ width: "30px", height: "30px" }}
                  />
                </a>
              </li>
              <li>
                <a href="#">
                  <img
                    src={linkedin}
                    style={{ width: "30px", height: "30px" }}
                  />
                </a>
              </li>
              <li>
                <a href="#">
                  <img
                    src={instagram}
                    style={{ width: "30px", height: "30px" }}
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
