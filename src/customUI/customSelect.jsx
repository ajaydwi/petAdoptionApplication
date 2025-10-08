import React, { useState, useEffect, useRef } from "react";
import "./customSelect.css"; // for styling

const CustomSelect = ({
  options = [],
  placeholder = "Select option",
  onChange,
  style = {},
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(placeholder);
  const dropdownRef = useRef(null);

  const handleSelect = (option) => {
    setSelected(option.label);
    setIsOpen(false);
    onChange && onChange(option.value);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="custom-select" ref={dropdownRef} style={style}>
      <div
        className={`select-selected ${isOpen ? "select-arrow-active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selected}
      </div>

      {isOpen && (
        <div className="select-items">
          {options.map((option, index) => (
            <div
              key={index}
              className={`select-item ${
                option.label === selected ? "same-as-selected" : ""
              }`}
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
