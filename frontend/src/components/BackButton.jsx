import { Link } from "react-router-dom";
import { LuArrowLeft } from "react-icons/lu";

export default function BackButton({ destination = "/", children = "Back to library" }) {
  return <Link className="back-link" to={destination}><LuArrowLeft aria-hidden="true" />{children}</Link>;
}