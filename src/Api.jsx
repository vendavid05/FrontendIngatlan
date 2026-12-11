import axios from "axios";
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import IngatlanReszletes from "./components/IngatlanReszletes";

export const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "ingatlan/:id",
    element: <IngatlanReszletes />,
  },
]);