import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline";
}

export function Badge({ className = "", variant = "default", ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
  
  const variants = {
    default: "bg-[#006565] text-white hover:bg-[#008080]",
    secondary: "bg-[#d9e6da] text-[#006565] hover:bg-[#d9e6da]/80",
    destructive: "bg-[#ffdad6] text-[#ba1a1a] hover:bg-[#ffdad6]/80",
    outline: "text-[#181c1c] border border-[#bdc9c8]",
  };

  return (
    <div className={`${baseStyles} ${variants[variant]} ${className}`} {...props} />
  );
}
