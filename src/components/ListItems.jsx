import React from "react";
import Item from "./Item";
import NoItem from "./NoItem";

export default function ListItems({
  products,
  onDeleteItem,
  onUpdateItem,
  filterButtons,
}) {
  return (
    <>
      <ul className="shopping-list list-unstyled">
        {products.length > 0 ? (
          products.map((i, index) => (
            <Item
              product={i}
              key={index}
              DeleteItem={onDeleteItem}
              UpdateItem={onUpdateItem}
              filterButtons={filterButtons}
            />
          ))
        ) : (
          <NoItem />
        )}
      </ul>
    </>
  );
}
