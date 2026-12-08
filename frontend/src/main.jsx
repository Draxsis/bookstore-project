import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { SnackbarProvider } from "notistack";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <SnackbarProvider maxSnack={2} autoHideDuration={3500}>
      <App />
    </SnackbarProvider>
  </BrowserRouter>
);