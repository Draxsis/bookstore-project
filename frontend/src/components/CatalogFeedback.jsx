import { LuCircleAlert } from "react-icons/lu";
import Spinner from "./Spinner";

export default function CatalogFeedback({ loading, error, retry }) {
  if (loading) return <Spinner />;
  return (
    <div className="catalog-state">
      <LuCircleAlert aria-hidden="true" />
      <p role="alert">{error}</p>
      <button className="button secondary" onClick={retry}>Try again</button>
    </div>
  );
}