import BookSingleCard from "./BookSingleCard";

export default function BooksCard({ books }) {
  return <div className="book-grid">{books.map((book) => <BookSingleCard key={book._id} book={book} />)}</div>;
}