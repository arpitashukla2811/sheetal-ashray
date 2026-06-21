import React from "react";

interface CardProps {
  variant?: "light" | "dark";
  glow?: boolean;
  className?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export default function Card({
  variant = "light",
  glow = false,
  className = "",
  header,
  footer,
  children,
}: CardProps) {
  const baseClasses =
    "border rounded-2xl p-8 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] flex flex-col relative overflow-hidden hover:-translate-y-1.5";

  const variantClasses = {
    light:
      "bg-base-bg border-primary-green/10 text-text-dark shadow-sm hover:shadow-md hover:border-accent-gold/40",
    dark:
      "bg-secondary-dark border-white/5 text-text-light hover:shadow-lg hover:border-accent-gold/40",
  }[variant];

  // Glow line at the top
  const glowClasses = glow
    ? "before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-[3px] before:bg-gradient-to-r before:from-accent-gold before:to-primary-green before:opacity-0 before:transition-all before:duration-300 hover:before:opacity-100"
    : "";

  const combinedClass = `${baseClasses} ${variantClasses} ${glowClasses} ${className}`;

  return (
    <div className={combinedClass}>
      {header && <div className="mb-5">{header}</div>}
      <div className="flex-1">{children}</div>
      {footer && <div className="mt-6 flex items-center">{footer}</div>}
    </div>
  );
}
