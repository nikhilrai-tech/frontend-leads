// components/ui/Button.jsx

import React from "react";
import classNames from "classnames";

export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
  loading = false,
  ...props
}) {
  const baseClasses =
    "px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1";

  const variants = {
    primary:
      "bg-[#2d327e] text-white hover:bg-blue-700 focus:ring-blue-500 disabled:bg-blue-300",
    secondary:
      "bg-white text-[#2d327e] border border-[#2d327e] border-2 hover:bg-gray-300 focus:ring-gray-400 disabled:bg-gray-100",
    danger:
      "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 disabled:bg-red-300",
  };

  const classes = classNames(
    baseClasses,
    variants[variant],
    disabled || loading ? "cursor-not-allowed" : "",
    className
  );

  return (
    <button
      type={type}
      onClick={onClick}
      variant={variant}
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
