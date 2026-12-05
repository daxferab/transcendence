const base = "bg-secondary rounded-4xl p-8";

function Card({ className = "", ...children }) {
  return <div className={`${base} ${className}`} {...children} ></div>;
}

export default Card;
