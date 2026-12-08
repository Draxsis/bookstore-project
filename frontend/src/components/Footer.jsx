import { LuArrowUpRight } from "react-icons/lu";
import { isDemo } from "../catalog";

export default function Footer() {
  return (
    <footer className="site-footer container">
      <p>Folio <span aria-hidden="true">·</span> {isDemo ? "Demo changes are saved in this browser." : "Personal library"}</p>
      <a href="https://github.com/Draxsis/bookstore-project">View source <LuArrowUpRight aria-hidden="true" /></a>
    </footer>
  );
}