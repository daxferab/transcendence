import type { ComponentProps } from "react";

const base =
  "w-full px-3 py-2 \
  rounded-full border-2 border-accent-200 \
  focus:outline-4 focus:-outline-offset-3 focus:outline-accent-500";

function Input({ className = "", ...attributes }: ComponentProps<"input">) {
  return <input className={`${base} ${className}`} {...attributes} />;
}

export default Input;
