import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSnackbar } from "notistack";
import { LuTrash2 } from "react-icons/lu";
import BackButton from "../components/BackButton";
import CatalogFeedback from "../components/CatalogFeedback";
import { catalog, errorMessage } from "../catalog";
import useCatalog from "../useCatalog";

export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const state = useCatalog(id);
  const details = `/books/details/${id}`;

  async function remove() {
    setDeleting(true);
    setError("");

    try {
      await catalog.remove(id);
      enqueueSnackbar("Book removed from your library.", { variant: "success" });
      navigate("/", { replace: true });
    } catch (requestError) {
      setError(errorMessage(requestError));
      setDeleting(false);
    }
  }

  return (
    <section className="container narrow">
      <BackButton destination={details}>Back to book</BackButton>
      <h1>Delete book</h1>
      {state.data ? (
        <div className="panel delete-panel">
          <p>Remove <strong>{state.data.title}</strong> from your library? This action is permanent.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="actions">
            <Link className="button secondary" to={details}>Cancel</Link>
            <button className="button danger" disabled={deleting} onClick={remove}><LuTrash2 aria-hidden="true" />{deleting ? "Deleting…" : "Delete book"}</button>
          </div>
        </div>
      ) : <CatalogFeedback {...state} />}
    </section>
  );
}