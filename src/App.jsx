import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import "./index.css";
import Header from "./components/Header";
import AddItemForm from "./components/AddItemForm";
import FilterButtons from "./components/FilterButtons";
import ListItems from "./components/ListItems";
// import { products } from "./products";

function App() {
  const [items, setItems] = useState([]);
  const [filterButtons, setFilterButtons] = useState("all");

  function handleAddItem(item) {
    setItems((items) => [...items, item]);
    setFilterButtons("all");
  }

  function handleDeleteItem(id) {
    setItems((items) => items.filter((i) => i.id != id));
  }

  function handleUpdateItem(id) {
    const updatedItem = (items) =>
      items.map((item) =>
        item.id == id ? { ...item, completed: !item.completed } : item
      );

    setItems(updatedItem);
  }

  function handleClearItems() {
    setItems([]);
  }

  return (
    <>
      <div className="container">
        <Header />
        <AddItemForm onAddItem={handleAddItem} />
        {items.length > 0 && (
          <FilterButtons
            filterButtons={filterButtons}
            setFilterButtons={setFilterButtons}
            onClearItems={handleClearItems}
          />
        )}

        <ListItems
          products={items}
          onDeleteItem={handleDeleteItem}
          onUpdateItem={handleUpdateItem}
          filterButtons={filterButtons}
        />
      </div>
    </>
  );
}

export default App;
