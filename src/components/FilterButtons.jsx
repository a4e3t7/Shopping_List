import React, { useState } from "react";

export default function FilterButtons({
  filterButtons,
  setFilterButtons,
  onClearItems,
}) {
  return (
    <>
      <div className="filter-buttons border rounded p-3 mb-3 d-flex justify-content-between">
        <div>
          <button
            className={`btn me-1 ${
              filterButtons == "all" ? "btn-primary" : "btn-secondary"
            }`}
            onClick={() => setFilterButtons("all")}
          >
            All
          </button>
          <button
            className={`btn me-1 ${
              filterButtons == "complete" ? "btn-primary" : "btn-secondary"
            }`}
            onClick={() => setFilterButtons("complete")}
          >
            Completed
          </button>
          <button
            className={`btn me-1 ${
              filterButtons == "incomplete" ? "btn-primary" : "btn-secondary"
            }`}
            onClick={() => setFilterButtons("incomplete")}
          >
            Incompleted
          </button>
        </div>
        <button className="btn btn-outline-danger clear" onClick={onClearItems}>
          Clear
        </button>
      </div>
    </>
  );
}
