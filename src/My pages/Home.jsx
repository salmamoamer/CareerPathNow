import React, { useEffect, useState } from "react";
import "./Home.css";
import sec2 from "../assets/sec2.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faBullhorn,
  faCarBattery,
  faChartPie,
  faCode,
  faDiamond,
  faGlobe,
  faHelmetSafety,
  faLaptop,
  faMoneyBill,

  faPen,
} from "@fortawesome/free-solid-svg-icons";
import Card from "react-bootstrap/Card";
import CardGroup from "react-bootstrap/CardGroup";
import card1 from "../assets/img-sec3.jpg";
import card2 from "../assets/pexels-olly-3779409.jpg";
import card3 from "../assets/pexels-tima-miroshnichenko-5439143.jpg";
import ExploerByCategoryCard from "../Components/ExploerByCategoryCard/ExploerByCategoryCard";

const iconMap = {
  faDiamond: faDiamond,
  faCarBattery: faCarBattery,
  faChartPie: faChartPie,
  faMoneyBill: faMoneyBill,
  faCode: faCode,
  faHelmetSafety: faHelmetSafety,
  faBullhorn: faBullhorn,
  faLaptop: faLaptop,
};

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [sectionThreeCards, setSectionThreeCards] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5232/api/Categories")
      .then((response) => response.json())
      .then((data) => setCategories(data))
      .catch((error) => console.error("Error fetching categories:", error));
  }, []);

  useEffect(() => {
    fetch("http://localhost:5232/api/AboutCards")
      .then((response) => response.json())
      .then((data) => setSectionThreeCards(data))
      .catch((error) => console.error("Error fetching about cards:", error));
  }, []);
  return (
    <div className="parent">
      <header>
        <div className="container ">
          <div className="row">
            <div className="col-md-8 col-lg-8">
              <h2>Find the job of your Dreams</h2>
              <h5>
                Find You New Job Today! New Job Postings Everyday
                <br />
                just for you, browse the job you want and apply
                <br /> wherever you want.
              </h5>
              <button>
                {" "}
                <a href="#">Read More</a>
              </button>
              <h4 className="title"> Trending Jobs keyword :</h4>
              <div className="popularJobs  gap-5 ">
                <p>Web Developer</p>
                <p>Marketing</p>
                <p>UI/UX Designer</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* section-Two */}
      <div className="section-two">
        <div className="container">
          <div className="  row align-items-center">
            <div className=" left-row col-lg-6 col-12 mb-4 mb-lg-0">
              <img className="w-100" src={sec2} />
            </div>
            <div className=" right-row d-flex flex-column gap-3 gap-md-4 gap-lg-3 col-12  col-lg-6 text-center text-md-start">
              <h2>Benefits About Learning Expertise:</h2>
              <div className="benefits">
                <div className="text ">
                  <h3>
                    <FontAwesomeIcon icon={faBriefcase} className="me-2" />
                    Understanding the job market and skills required
                  </h3>
                  <p className="col-12 col-md-8">
                    You will be able to learn about the professional
                    requirements of each job, which will help you improve your
                    skills and guide your efforts to develop specific areas.
                  </p>
                </div>
                <div className="text">
                  <h3>
                    <FontAwesomeIcon icon={faPen} className="me-2" /> Improve
                    communication and writing skills
                  </h3>
                  <p>
                    You will learn how to craft professional resumes and cover
                    letters (CV), as well as how to handle professional
                    correspondence, which is essential for a job opportunity.
                  </p>
                </div>
                <div className="text">
                  <h3>
                    <FontAwesomeIcon icon={faGlobe} className="me-2" />
                    Expanding the professional network
                  </h3>
                  <p>
                    The application will enable you to communicate with
                    employers or specialists in your field, enhancing your
                    chances of getting jobs or training in the future.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* section-Three */}
      <div className="section3 bg-light p-5">
        <div className="title3 container">
          <h4>About Us</h4>
          <h5>we help you to achieve your goals and make your life better</h5>
        </div>
        <CardGroup className="container gap-5">
          {sectionThreeCards.map((card, index) => (
            <Card key={index}>
              <Card.Img src={card.img} />
              <Card.Body>
                <Card.Title>{card.title}</Card.Title>
                <Card.Text>{card.text}</Card.Text>
              </Card.Body>
              <Card.Footer>
                <small className="text-muted">{card.footer}</small>
              </Card.Footer>
            </Card>
          ))}
        </CardGroup>
      </div>

      {/* section-Four */}
      <div className="cats bg-light">
        <h2 className="container text-info p-3">Explore by category</h2>
        <div className="section4 container">
          <div className="row g-3">
            {categories.map((category, index) => (
              <div key={index} className="col-12 col-md-4 col-lg-3">
                <ExploerByCategoryCard icon={iconMap[category.icon]} title={category.title} p={category.description} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
