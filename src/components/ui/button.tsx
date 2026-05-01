import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      primary: "bg-[#006565] text-white hover:bg-[#008080]",
      secondary: "bg-[#f6faf9] text-[#181c1c] hover:bg-[#ebefee] border border-[#bdc9c8]",
      danger: "bg-[#ba1a1a] text-white hover:bg-red-700",
      ghost: "hover:bg-black/5 text-[#5f6f72]",
    };

    const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

    return (
      <button ref={ref} className={combinedClasses} {...props} />
    );
  }
);
Button.displayName = "Button";
