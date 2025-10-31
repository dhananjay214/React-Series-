import Marks from "./Marks";
import "../css-files/Card.css"; // Import the CSS file

function Card({ name, marks }) {
  return (
    <div className="card">
      <div className="card-header">{name}</div>
      <div className="card-body">
        <Marks marks={marks} />
      </div>
    </div>
  );
}

export default Card;
