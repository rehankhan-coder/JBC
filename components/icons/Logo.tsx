import React from 'react';

const Logo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    viewBox="0 0 200 200"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width="200" height="200" rx="30" fill="#0052cc" />
    <text 
      x="50%" 
      y="50%" 
      textAnchor="middle" 
      dy=".3em" 
      fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'"
      fontSize="90" 
      fontWeight="bold" 
      fill="white"
    >
      JBC
    </text>
  </svg>
);

export default Logo;
