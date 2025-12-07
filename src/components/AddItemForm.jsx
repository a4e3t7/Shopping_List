import React, { useState } from "react";

export default function AddItemForm({ onAddItem }) {
  const [name, setName] = useState("");

  function handleFormSubmit(e) {
    e.preventDefault();
    const item = {
      id: crypto.randomUUID(),
      name,
      completed: false,
    };

    onAddItem(item);

    setName("");
  }
  return (
    <>
      <form
        action="#"
        className="shopping-form border rounded p-3 mb-3"
        onSubmit={handleFormSubmit}
      >
        <div className="input-group">
          <input
            type="text"
            id="item-name"
            className="form-control"
            placeholder="Enter your ingredients.."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <i className="bi bi-plus"></i>
          </button>
        </div>
      </form>
    </>
  );
}
