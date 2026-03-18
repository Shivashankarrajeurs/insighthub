import { useState } from "react";
import AddForm from "./components/AddForm";
import Card from "./components/Card";
import SearchBar from "./components/SearchBar";

function App() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  const addItem = (item) => {
    setItems([item, ...items]);
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const filtered = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>InsightHub</h1>

      <AddForm addItem={addItem} />
      <SearchBar setSearch={setSearch} />

      {filtered.map((item) => (
        <Card key={item.id} item={item} deleteItem={deleteItem} />
      ))}
    </div>
  );
}

export default App;