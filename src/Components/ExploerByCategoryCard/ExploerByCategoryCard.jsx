import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ExploerByCategoryCard({icon, title, p}) {
  return (
    <div className="box">
      <FontAwesomeIcon icon={icon} className="icon" />
      <h3>{title}</h3>
      <p>{p}</p>
    </div>
  );
}
