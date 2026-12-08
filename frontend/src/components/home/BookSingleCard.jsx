import { Link } from "react-router-dom";
import { LuArrowUpRight } from "react-icons/lu";

export function BookCover({ book }) {
  return (
    <div className={"cover cover-" + (book.cover || "default")} aria-hidden="true">
      <div className="cover-art" />
      <span className="cover-title">{book.title}</span>
      <span className="cover-author">{book.author}</span>
    </div>
  );
}

export default function BookSingleCard({ book }) {
  return (
    <article className="book-card">
      <Link to={`/books/details/${book._id}`} className="book-card-link">
        <div className={"book-stage stage-" + (book.cover || "default")}><BookCover book={book} /></div>
        <div className="book-info">
          <div className="book-meta"><span>{book.genre || "Uncategorized"}</span><span>{book.publishYear}</span></div>
          <h3>{book.title}</h3>
          <div className="book-byline"><p>{book.author}</p><LuArrowUpRight aria-hidden="true" /></div>
        </div>
      </Link>
    </article>
  );
}