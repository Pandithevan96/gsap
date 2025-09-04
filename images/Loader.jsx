// Loader.js
import React from "react";
import { gsap } from "gsap";

const Loader = ({ 
  size = "medium", 
  color = "blue", 
  type = "spinner",
  fullScreen = false,
  text = "Loading..."
}) => {
  // Size classes
  const sizeClasses = {
    small: "w-8 h-8",
    medium: "w-12 h-12",
    large: "w-16 h-16",
    xl: "w-20 h-20"
  };

  // Color classes
  const colorClasses = {
    blue: "text-blue-500",
    amber: "text-amber-500",
    green: "text-green-500",
    red: "text-red-500",
    purple: "text-purple-500",
    white: "text-white"
  };

  // Spinner types
  const spinnerTypes = {
    spinner: (
      <div className={`${sizeClasses[size]} ${colorClasses[color]} animate-spin rounded-full border-4 border-solid border-current border-r-transparent`}></div>
    ),
    dots: (
      <div className="flex space-x-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`${sizeClasses[size === "xl" ? "large" : size === "large" ? "medium" : "small"]} ${colorClasses[color]} rounded-full animate-bounce`}
            style={{ animationDelay: `${i * 0.1}s` }}
          ></div>
        ))}
      </div>
    ),
    ring: (
      <div className={`${sizeClasses[size]} ${colorClasses[color]} animate-spin rounded-full border-2 border-solid border-current border-t-transparent`}></div>
    ),
    bars: (
      <div className="flex space-x-1 items-end h-12">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`w-2 ${colorClasses[color]} animate-pulse`}
            style={{ 
              height: `${20 + (i * 10)}px`,
              animationDelay: `${i * 0.1}s`
            }}
          ></div>
        ))}
      </div>
    ),
    modern: (
      <div className={`${sizeClasses[size]} relative`}>
        <div className={`absolute inset-0 ${colorClasses[color]} animate-spin rounded-full border-4 border-dashed border-current`}></div>
        <div className={`absolute inset-2 ${colorClasses[color]} animate-spin-reverse rounded-full border-4 border-dotted border-current`}></div>
      </div>
    )
  };

  // Fullscreen loader
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
        {spinnerTypes[type]}
        {text && <p className="mt-4 text-white font-medium">{text}</p>}
      </div>
    );
  }

  // Inline loader
  return (
    <div className="flex flex-col items-center justify-center">
      {spinnerTypes[type]}
      {text && <p className="mt-2 text-gray-600 text-sm">{text}</p>}
    </div>
  );
};

export default Loader;