import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-sans font-semibold rounded-full cursor-pointer transition-all duration-300 ease-out active:scale-[0.97] hover:scale-[1.01] gap-2 border border-transparent outline-none focus:ring-2 focus:ring-accent-gold/40";

  const sizeClasses = {
    sm: "px-4 py-2 text-xs",
    md: "px-7 py-3 text-sm",
    lg: "px-9 py-4 text-base",
  }[size];

  const variantClasses = {
    primary:
      "bg-primary-green text-text-light shadow-sm hover:bg-accent-gold hover:text-secondary-dark hover:-translate-y-0.5 hover:shadow-md",
    secondary:
      "bg-accent-gold text-secondary-dark shadow-sm hover:bg-primary-green hover:text-text-light hover:-translate-y-0.5 hover:shadow-md",
    outline:
      "bg-transparent border-primary-green text-primary-green hover:bg-primary-green hover:text-text-light hover:-translate-y-0.5 hover:shadow-sm",
  }[variant];

  const widthClass = fullWidth ? "w-full" : "w-fit";

  const combinedClass = `${baseClasses} ${sizeClasses} ${variantClasses} ${widthClass} ${className}`;

  return (
    <button className={combinedClass} {...props}>
      {children}
    </button>
  );
}
