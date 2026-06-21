import React from 'react';

export default function Logo({ className = "w-8 h-8", color = "currentColor" }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle outline for elegance */}
      <circle cx="50" cy="50" r="45" stroke={color} strokeWidth="1.2" className="opacity-20" />
      
      {/* Detailed lady silhouette profile facing left */}
      <path 
        d="M 52.8 28.5
           C 49.5 29.0, 46.5 30.5, 44.8 33.0 
           C 43.0 35.5, 42.2 38.5, 41.8 41.5 
           C 41.5 43.0, 41.0 44.5, 39.5 45.5 
           C 38.2 46.5, 36.8 47.0, 35.8 48.0 
           C 34.2 49.0, 32.8 50.2, 32.5 52.0 
           C 32.2 53.8, 33.8 55.0, 35.5 55.5 
           C 37.2 56.0, 37.8 57.5, 37.2 59.0 
           C 36.2 61.2, 34.2 63.0, 32.2 64.8 
           C 30.2 66.5, 29.2 68.2, 29.8 70.0 
           C 30.4 71.8, 32.2 72.5, 34.0 72.8 
           C 36.2 73.2, 39.0 72.5, 41.0 70.8 
           C 43.0 69.0, 44.5 66.5, 45.8 64.0 
           C 47.2 61.0, 48.8 58.0, 50.2 55.0 
           C 51.5 52.0, 52.5 49.0, 53.0 45.8 
           C 53.5 42.5, 53.8 39.0, 53.2 35.8 
           C 52.8 33.2, 52.5 31.0, 52.8 28.5 Z" 
        fill={color} 
      />
      
      {/* Elegant hair bun at the top-back */}
      <path 
        d="M 52.5 34.0 
           C 54.8 31.8, 57.8 30.5, 61.0 31.0 
           C 64.2 31.5, 66.8 33.8, 67.8 36.8 
           C 68.8 39.8, 68.2 43.0, 65.8 45.2 
           C 63.5 47.5, 60.2 48.5, 57.0 48.0 
           C 53.8 47.5, 51.2 45.2, 50.2 42.2 
           C 49.2 39.2, 49.8 36.0, 52.5 34.0 Z" 
        fill={color} 
      />
      
      {/* Sweep of the neck/shoulders */}
      <path 
        d="M 43.5 62.0 
           C 42.5 65.5, 41.0 69.0, 38.5 72.0 
           C 35.0 76.2, 30.2 79.2, 24.8 81.0 
           C 23.5 81.5, 23.0 82.0, 23.0 82.8 
           C 23.0 83.5, 23.8 84.0, 24.8 84.0 
           C 31.5 84.0, 39.2 80.5, 44.5 75.0 
           C 48.8 70.8, 51.0 65.2, 52.2 59.5 
           C 48.8 60.5, 45.8 61.5, 43.5 62.0 Z" 
        fill={color} 
      />
      
      {/* Light pink/white curved hair streaks to match the card bun textures */}
      <path 
        d="M 47.5 33.5 C 45.8 36.8, 45.0 40.5, 44.8 44.2" 
        stroke="white" 
        strokeWidth="1.2" 
        strokeLinecap="round" 
        className="opacity-70"
      />
      <path 
        d="M 50.8 35.5 C 49.2 39.2, 48.5 43.2, 48.2 47.2" 
        stroke="white" 
        strokeWidth="1.2" 
        strokeLinecap="round" 
        className="opacity-70"
      />
      <path 
        d="M 56.5 35.0 C 55.5 37.8, 55.0 40.8, 54.8 43.8" 
        stroke="white" 
        strokeWidth="1.2" 
        strokeLinecap="round" 
        className="opacity-70"
      />
      <path 
        d="M 59.2 34.0 C 57.8 36.8, 57.0 39.8, 56.8 42.8" 
        stroke="white" 
        strokeWidth="1.2" 
        strokeLinecap="round" 
        className="opacity-70"
      />
      <path 
        d="M 61.5 36.8 C 60.5 39.0, 59.8 41.2, 59.5 43.5" 
        stroke="white" 
        strokeWidth="1.0" 
        strokeLinecap="round" 
        className="opacity-60"
      />
    </svg>
  );
}
