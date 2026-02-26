"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  selected?: boolean;
}

const variantClasses: Record<string, string> = {
  primary:
    "bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-900/40",
  ghost: "bg-white/5 hover:bg-white/10 text-zinc-200",
  outline:
    "border border-zinc-700 hover:border-violet-500 text-zinc-300 hover:text-white",
};

const sizeClasses: Record<string, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      selected = false,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const selectedClasses = selected
      ? "border-violet-500 bg-violet-600/20 text-violet-300 ring-1 ring-violet-500/60"
      : "";

    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center justify-center gap-2 rounded-xl font-medium
          transition-all duration-200 focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-violet-500
          disabled:opacity-40 disabled:cursor-not-allowed
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          ${selectedClasses}
          ${className}
        `}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
