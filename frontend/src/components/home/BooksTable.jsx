import { Link } from "react-router-dom";
import { LuArrowUpRight } from "react-icons/lu";

export default function BooksTable({ books }) {
  return (
    <div className="table-wrap">
      <table>
        <caption className="sr-only">Books in the library</caption>
        <thead><tr><th scope="col">Title</th><th scope="col">Author</th><th scope="col">Genre</th><th scope="col">Year</th></tr></thead>
        <tbody>
          {books.map((book) => (
            <tr key={book._id}>
              <th scope="row"><Link to={`/books/details/${book._id}`}>{book.title} <LuArrowUpRight aria-hidden="true" /></Link></th>
              <td>{book.author}</td><td>{book.genre || "Uncategorized"}</td><td>{book.publishYear}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}