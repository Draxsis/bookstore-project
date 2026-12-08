import { LuSearch, LuX } from "react-icons/lu";

export default function SearchBar({ query, setQuery }) {
  return (
    <div className="search-field">
      <LuSearch aria-hidden="true" />
      <input type="search" aria-label="Search books" placeholder="Search title, author, or year…" value={query} onChange={(event) => setQuery(event.target.value)} />
      {query && <button className="icon-button" aria-label="Clear search" onClick={() => setQuery("")}><LuX aria-hidden="true" /></button>}
    </div>
  );
}