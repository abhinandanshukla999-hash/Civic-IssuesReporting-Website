import React from "react";

const Spinner = ({
  size = "md",
  color = "blue",
  label = "Loading...",
  showLabel = false,
}) => {

  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-4",
    lg: "h-12 w-12 border-4",
    xl: "h-16 w-16 border-[5px]",
  };

  const colors = {
    blue: "text-blue-600",
    white: "text-white",
    gray: "text-gray-500",
    green: "text-green-500",
    red: "text-red-500",
    purple: "text-purple-500",
  };

  return (
    <div
      className="flex items-center justify-center gap-3 h-200"
      role="status"
      aria-live="polite"
    >
      <div
        className={`
          rounded-full
          border-solid
          border-current/20
          border-t-current
          animate-spin
          motion-reduce:animate-none
          ${sizes[size] || sizes.md}
          ${colors[color] || colors.blue}
        `}
      />

      {showLabel && (
        <span className="text-sm font-medium text-gray-600">
          {label}
        </span>
      )}

      <span className="sr-only">{label}</span>
    </div>
  );
};

export default Spinner;
