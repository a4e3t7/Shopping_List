import React from "react";

export default function Item({
  product,
  DeleteItem,
  UpdateItem,
  filterButtons,
}) {
  if (filterButtons == "incomplete" && product.completed) {
    return null;
  }

  if (filterButtons == "complete" && !product.completed) {
    return null;
  }

  return (
    <li
      className="border rounded p-2 mb-1 d-flex"
      style={
        product.completed
          ? {
              textDecoration: "line-through",
              color: "#999",
              backgroundColor: "#F7CAC9",
              transition: "0.3s",
            }
          : {}
      }
    >
      <input
        type="checkbox"
        className="form-input-check"
        checked={product.completed}
        onChange={() => UpdateItem(product.id)}
      />
      <div className="item-name">{product.name}</div>
      <i
        className="fs-3 bi bi-x text-danger delete-icon"
        onClick={() => DeleteItem(product.id)}
      ></i>
    </li>
  );
}
