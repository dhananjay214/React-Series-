import Card from "./Components/Card";
import { persons } from "./data/persons";
import "./css-files/App.css"; // import the CSS file

function App() {
  return (
    <div className="app">
      <h1 className="app-title">Hi, I am Dhananjay learning React 🚀</h1>
      <div className="card-container">
        {persons.map((person, index) => (
          <Card key={index} name={person.name} marks={person.marks} />
        ))}
      </div>
    </div>
  );
}

export default App;
