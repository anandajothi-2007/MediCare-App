
import React from "react";

function SearchBar({ search, onSearchChange }) {
  console.log("SearchBar rendered");

  return (
    <input
      type="text"
      className="doctor-search"
      placeholder="Search doctors by name..."
      value={search}
      onChange={onSearchChange}
    />
  );
}

export default React.memo(SearchBar);
