import React, { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  isLoading?: boolean;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  isLoading = false,
  fullWidth = false,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles = `
    px-6 py-3 rounded-lg font-semibold
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900
    disabled:opacity-50 disabled:cursor-not-allowed
    flex items-center justify-center gap-2
    ${fullWidth ? "w-full" : ""}
  `;

  const variantStyles = {
    primary: `
      bg-gradient-to-r from-yellow-500 to-amber-600
      text-black
      hover:from-yellow-400 hover:to-amber-500
      shadow-lg shadow-yellow-500/30
      hover:shadow-yellow-500/50
      focus:ring-yellow-500
    `,
    secondary: `
      bg-gray-800
      text-white
      hover:bg-gray-700
      border-2 border-gray-700
      focus:ring-gray-500
    `,
    outline: `
      bg-transparent
      text-yellow-500
      border-2 border-yellow-500
      hover:bg-yellow-500
      hover:text-black
      focus:ring-yellow-500
    `,
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;
