import { useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowDown, LuBookOpen, LuLayoutGrid, LuList, LuPlus } from "react-icons/lu";
import SearchBar from "../components/SearchBar";
import BooksCard from "../components/home/BooksCard";
import BooksTable from "../components/home/BooksTable";
import CatalogFeedback from "../components/CatalogFeedback";
import useCatalog from "../useCatalog";

const sortBooks = {
  recent: () => 0,
  title: (a, b) => a.title.localeCompare(b.title),
  newest: (a, b) => Number(b.publishYear) - Number(a.publishYear),
  oldest: (a, b) => Number(a.publishYear) - Number(b.publishYear),
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("recent");
  const [view, setView] = useState("grid");
  const { data: books = [], loading, error, retry } = useCatalog();
  const genres = [...new Set(books.map((book) => book.genre || "Uncategorized"))].sort();
  const search = query.trim().toLowerCase();
  const visibleBooks = books.filter((book) => {
    const matchesGenre = !genre || (book.genre || "Uncategorized") === genre;
    return matchesGenre && [book.title, book.author, String(book.publishYear)].some((value) => value.toLowerCase().includes(search));
  }).sort(sortBooks[sort]);

  return (
    <div className="container home">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow"><LuBookOpen aria-hidden="true" /> Your personal library</p>
          <h1 id="hero-title">A home for<br /> <em>your books.</em></h1>
          <p className="hero-description">Catalog the books you love and find them again whenever you need them.</p>
          <a className="button hero-button" href="#collection">Browse collection <LuArrowDown aria-hidden="true" /></a>
        </div>
      </section>

      <section id="collection" aria-labelledby="collection-title">
        <div className="section-heading">
          <div>
            <h2 id="collection-title">My collection</h2>
            <p aria-live="polite">
              {loading ? "Loading library…" : error ? "Catalog unavailable" :
                `${visibleBooks.length === books.length ? books.length : `${visibleBooks.length} of ${books.length}`} ${books.length === 1 ? "book" : "books"}`}
            </p>
          </div>
          <div className="view-switch" role="group" aria-label="Catalog view">
            <button type="button" className="icon-button" aria-label="Grid view" aria-pressed={view === "grid"} onClick={() => setView("grid")}><LuLayoutGrid aria-hidden="true" /></button>
            <button type="button" className="icon-button" aria-label="List view" aria-pressed={view === "list"} onClick={() => setView("list")}><LuList aria-hidden="true" /></button>
          </div>
        </div>

        <div className="catalog-tools">
          <SearchBar query={query} setQuery={setQuery} />
          <div className="sort-field">
            <label htmlFor="book-sort">Sort by</label>
            <select id="book-sort" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="recent">Recently added</option>
              <option value="title">Title A–Z</option>
              <option value="newest">Newest publication</option>
              <option value="oldest">Oldest publication</option>
            </select>
          </div>
        </div>

        {genres.length > 0 && (
          <div className="genre-list" role="group" aria-label="Filter by genre">
            <button aria-pressed={!genre} onClick={() => setGenre("")}>All genres</button>
            {genres.map((item) => <button key={item} aria-pressed={genre === item} onClick={() => setGenre(item)}>{item}</button>)}
          </div>
        )}

        {loading || error ? <CatalogFeedback loading={loading} error={error} retry={retry} />
          : visibleBooks.length > 0 ? (view === "grid" ? <BooksCard books={visibleBooks} /> : <BooksTable books={visibleBooks} />)
          : (
            <div className="catalog-state">
              <LuBookOpen aria-hidden="true" />
              <h3>{books.length ? "No matching books" : "Your library is empty"}</h3>
              {books.length
                ? <button className="button secondary" onClick={() => { setGenre(""); setQuery(""); }}>Clear filters</button>
                : <Link className="button primary" to="/books/create"><LuPlus aria-hidden="true" /> Add your first book</Link>}
            </div>
          )}
      </section>
    </div>
  );
}