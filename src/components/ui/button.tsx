import React from "react";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg" | "icon";
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const variants = {
      primary: "bg-brand-primary text-white hover:bg-brand-primary-light shadow-sm",
      secondary: "bg-brand-surface text-brand-text hover:bg-brand-outline/50",
      outline: "border border-brand-outline bg-transparent text-brand-text hover:bg-brand-surface",
      ghost: "text-brand-muted hover:bg-brand-surface hover:text-brand-text",
      destructive: "bg-brand-error text-white hover:bg-red-700",
    };
    const sizes = {
      sm: "h-8 px-3 text-xs rounded-lg",
      md: "h-10 px-4 text-sm rounded-xl",
      lg: "h-12 px-6 text-base rounded-xl",
      icon: "h-10 w-10 rounded-xl",
    };

    return (
      <Comp
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/30 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          variants[variant], sizes[size], className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
