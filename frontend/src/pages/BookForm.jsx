import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSnackbar } from "notistack";
import { LuCheck } from "react-icons/lu";
import BackButton from "../components/BackButton";
import CatalogFeedback from "../components/CatalogFeedback";
import { catalog, errorMessage } from "../catalog";
import useCatalog from "../useCatalog";

function BookFields({ book, cancelTo }) {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    for (const field of Object.keys(fields)) fields[field] = fields[field].trim();
    fields.publishYear = Number(fields.publishYear);
    if (!fields.title || !fields.author) {
      setError("Enter both a title and an author.");
      return;
    }
    setSaving(true);
    setError("");

    try {
      const id = book ? book._id : (await catalog.create(fields))._id;
      if (book) await catalog.update(id, fields);
      enqueueSnackbar(book ? "Book updated." : "Book added to your library.", { variant: "success" });
      navigate(`/books/details/${id}`, { replace: true });
    } catch (requestError) {
      setError(errorMessage(requestError));
      setSaving(false);
    }
  }

  return (
    <form className="panel book-form" onSubmit={save}>
      <fieldset disabled={saving}>
        <label>Title <input name="title" defaultValue={book?.title} placeholder="e.g. The Midnight Library" required maxLength={160} /></label>
        <label>Author <input name="author" defaultValue={book?.author} placeholder="e.g. Matt Haig" required maxLength={120} /></label>
        <div className="form-row">
          <label>Publication year <input name="publishYear" type="number" defaultValue={book?.publishYear} placeholder="2020" min={1} max={9999} required /></label>
          <label>Genre <span className="optional">(optional)</span><input name="genre" defaultValue={book?.genre} placeholder="e.g. Fiction" maxLength={40} /></label>
        </div>
        <label>Description <span className="optional">(optional)</span><textarea name="description" rows={4} maxLength={1000} defaultValue={book?.description} placeholder="A short summary or your reading notes" /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="actions">
          <button className="button primary" type="submit"><LuCheck aria-hidden="true" /> {saving ? "Saving…" : book ? "Save changes" : "Add book"}</button>
          <Link className="button secondary" to={cancelTo}>Cancel</Link>
        </div>
      </fieldset>
    </form>
  );
}

function EditFields({ id, cancelTo }) {
  const state = useCatalog(id);
  if (!state.data) return <CatalogFeedback {...state} />;
  return <BookFields book={state.data} cancelTo={cancelTo} />;
}

export default function BookForm() {
  const { id } = useParams();
  const cancelTo = id ? `/books/details/${id}` : "/";
  return (
    <section className="container narrow">
      <BackButton />
      <h1>{id ? "Edit book" : "Add a book"}</h1>
      {id ? <EditFields key={id} id={id} cancelTo={cancelTo} /> : <BookFields cancelTo={cancelTo} />}
    </section>
  );
}
