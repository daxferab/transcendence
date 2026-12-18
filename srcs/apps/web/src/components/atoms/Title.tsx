const base = "text-center font-extrabold";

function Title({ className = "", ...children }) {
  return <h1 className={`${base} ${className}`} {...children} />;
}

export default Title;
