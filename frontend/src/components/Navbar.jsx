import { Link, NavLink } from "react-router-dom";
import { LuBookOpen, LuPlus } from "react-icons/lu";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Link className="brand" to="/" aria-label="Folio home">
          <span className="brand-icon"><LuBookOpen aria-hidden="true" /></span>
          folio<span className="brand-dot">.</span>
        </Link>
        <nav aria-label="Main navigation">
          <NavLink className="nav-library" to="/" end>My library</NavLink>
          <Link className="button primary" to="/books/create"><LuPlus aria-hidden="true" /> Add book</Link>
        </nav>
      </div>
    </header>
  );
}