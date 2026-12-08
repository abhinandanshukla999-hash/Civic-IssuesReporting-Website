import React from "react";
const Spinner = ({ size = "md", color = "blue" }) => {
  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-4",
    lg: "h-12 w-12 border-4",
  };

  const colors = {
    blue: "border-blue-500",
    white: "border-white",
    gray: "border-gray-500",
  };

  return (
    <div
      className={`animate-spin rounded-full border-solid border-gray-300 border-t-transparent ${sizes[size]} ${colors[color]}`}
      role="status"
      aria-label="Loading"
    />
  );
};

export default Spinner;
