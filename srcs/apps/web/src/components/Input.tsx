import type { ComponentProps } from "react";

const base =
  "w-full px-3 py-2 \
  rounded-full border-3 border-primary-200 \
  focus:outline-4 focus:-outline-offset-3";

function Input({ className = "", ...children }: ComponentProps<"input">) {
  return <input className={`${base} ${className}`} {...children} />;
}

export default Input;
