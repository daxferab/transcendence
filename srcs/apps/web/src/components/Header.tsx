const base = "rounded-b-4xl bg-secondary";

function Header({ className = "" })
{
  return (
    <nav className={`${base} ${className}`}>
    </nav>
  )
}

export default Header;
