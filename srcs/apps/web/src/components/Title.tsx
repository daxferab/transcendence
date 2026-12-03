const base = "text-2xl text-center mb-6 font-extrabold";

function Title({ className = "", ...attributes }) {
  return <h1 className={`${base} ${className}`} {...attributes} />;
}

export default Title;
