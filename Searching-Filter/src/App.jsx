import { useState } from "react";
import { Username } from "./user";
import Table from "./Table";
import "./style.css";

function App() {
  const [query, setQuery] = useState("");
  const [showTable, setShowTable] = useState(false);

  const handleFocus = () => {
    setShowTable(true);
  };

  const search = (data) => {
    return data.filter(
      (items) =>
        items.name.toLowerCase().includes(query.toLowerCase()) ||
        items.email.toLowerCase().includes(query.toLocaleLowerCase())
    );
  };

  return (
    <div className="app">
      <input
        type="text"
        placeholder="Type your name..."
        className="search"
        onFocus={handleFocus}
        onChange={(e) => setQuery(e.target.value)}
      />
      {showTable && <Table data={search(Username)} />}
      {/* <ul className="list">
        {Username.filter(
          (student) =>
            student.name.toLowerCase().includes(query) ||
            student.email.toLowerCase().includes(query) ||
            student.gender.toLowerCase().includes(query)
        ).map((student) => (
          <li key={student.id} className="listItems">
            {student.name}
          </li>
        ))}
      </ul> */}
    </div>
  );
}

export default App;
