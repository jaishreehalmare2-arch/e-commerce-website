import React, { useState, useRef, useEffect } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

function Searchbar() {
  const [showSearch, setShowSearch] = useState(false); // controls if search box is visible
  const [query, setQuery] = useState(""); // stores what you type in input
  const inputRef = useRef(null); // used to auto-focus input
  const navigate = useNavigate(); // helps go to another page in React Router

  // Focus input when search bar opens
  useEffect(() => {
    if (showSearch && inputRef.current) inputRef.current.focus();
  }, [showSearch]);

  // Function to run when user presses Enter or clicks "Go"
  const handleSearch = () => {
    if (!query.trim()) {
      alert("Please enter something to search!");
      return;
    }

    // Navigate to search results page, with query in URL
    navigate(`/search?q=${encodeURIComponent(query)}`);

    // Reset search
    setQuery("");
    setShowSearch(false);
  };

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      {/* 🔍 Search Icon */}
      <FaMagnifyingGlass
        className="icon"
        style={{
          cursor: "pointer",
          fontSize: "22px",
          color: "#333",
        }}
        onClick={() => setShowSearch(!showSearch)}
      />

      {/* 📦 Search Box (only visible when icon is clicked) */}
      {showSearch && (
        <div
          style={{
            position: "absolute",
            top: "120%", // makes it appear below the icon
            left: "-150%",
            transform: "translateX(-50%)",
            background: "white",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
            borderRadius: "8px",
           
            display: "flex",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          <input
            ref={inputRef}
            type="text"
            placeholder="Search product ..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            style={{
              padding: "6px 10px",
              border: "2px solid #496fe3ff",
              borderRadius: "10px",
              outline: "none",
              width: "200px",
            }}
          />
          
        </div>
      )}
    </div>
  );
}

export default Searchbar;

