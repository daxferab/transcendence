import type { ComponentProps } from "react";

interface ButtonProps extends ComponentProps<"button"> {
  variant?: "orange" | "black";
}

const base = "w-full py-2 text-secondary font-bold rounded-2xl";
const colors = {
  orange: "bg-accent-500 hover:bg-accent-400",
  black: "bg-primary-200 hover:bg-primary-100",
};

function Button({ variant = "orange", ...attributes }: ButtonProps) {
  return <button className={`${base} ${colors[variant]}`} {...attributes} />;
}

export default Button;
