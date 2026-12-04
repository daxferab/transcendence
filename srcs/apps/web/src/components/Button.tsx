import type { ComponentProps } from "react";

interface ButtonProps extends ComponentProps<"button"> {
  variant?: "orange" | "black";
}

const base = "w-full py-2 text-secondary font-bold rounded-full cursor-pointer focus:outline-4 focus:-outline-offset-3";
const colors = {
  orange: "bg-accent-500 hover:bg-accent-400 focus:bg-accent-400 focus:outline-accent-500",
  black: "bg-primary-200 hover:bg-primary-100 focus:bg-primary-100 focus:outline-primary-500",
};

function Button({ className = "", variant = "orange", ...attributes }: ButtonProps) {
  return <button className={`${base} ${colors[variant]} ${className}`} {...attributes} />;
}

export default Button;
