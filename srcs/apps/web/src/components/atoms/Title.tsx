const base = "mb-6 font-extrabold";

function Title({ className = "", ...children }) {
  return <h1 className={`${base} ${className}`} {...children} />;
}

export default Title;
