import { Link, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import BookForm from "./pages/BookForm";
import ShowBook from "./pages/ShowBook";
import DeleteBook from "./pages/DeleteBook";

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books/create" element={<BookForm key="create" />} />
          <Route path="/books/details/:id" element={<ShowBook />} />
          <Route path="/books/edit/:id" element={<BookForm key="edit" />} />
          <Route path="/books/delete/:id" element={<DeleteBook />} />
          <Route path="*" element={
            <section className="container narrow">
              <h1>Page not found</h1>
              <Link className="button primary" to="/">Back to library</Link>
            </section>
          } />
        </Routes>
      </main>
      <Footer />
    </>
  );
}