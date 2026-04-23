import React, { useEffect, useState } from "react";
import CardGroup from "react-bootstrap/CardGroup";
import Card from "react-bootstrap/Card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ExploerByCategoryCard from "../Components/ExploerByCategoryCard/ExploerByCategoryCard";
import { faDiamond, faChartPie, faCarBattery, faMoneyBill, faCode, faHelmetSafety, faBullhorn, faLaptop } from "@fortawesome/free-solid-svg-icons";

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

const Data = () => {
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
    <div>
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

export default Data;