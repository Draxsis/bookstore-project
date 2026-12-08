import { Link, useParams } from "react-router-dom";
import { LuPencil, LuTrash2 } from "react-icons/lu";
import BackButton from "../components/BackButton";
import CatalogFeedback from "../components/CatalogFeedback";
import { BookCover } from "../components/home/BookSingleCard";
import useCatalog from "../useCatalog";

export default function ShowBook() {
  const { id } = useParams();
  const state = useCatalog(id);
  const book = state.data;

  return (
    <section className="container detail-page">
      <BackButton />
      {book ? (
        <div className="panel book-detail">
          <div className={"book-stage stage-" + (book.cover || "default")}><BookCover book={book} /></div>
          <div className="detail-content">
            <div className="book-meta"><span>{book.genre || "Uncategorized"}</span><span>{book.publishYear}</span></div>
            <h1>{book.title}</h1>
            <p className="detail-author">By {book.author}</p>
            <p className="description">{book.description || "No description added."}</p>
            <div className="actions">
              <Link className="button primary" to={`/books/edit/${id}`}><LuPencil aria-hidden="true" /> Edit book</Link>
              <Link className="button secondary danger-text" to={`/books/delete/${id}`}><LuTrash2 aria-hidden="true" /> Delete</Link>
            </div>
          </div>
        </div>
      ) : <CatalogFeedback {...state} />}
    </section>
  );
}