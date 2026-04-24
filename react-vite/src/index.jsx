import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  useParams,
} from "react-router-dom";
import Route from "./routes/Route";

const ReactRoot = ReactDOM.createRoot(document.getElementById("root")); // <div>// <h1>Hello React Developers ❤️❤️❤️</h1></div>
ReactRoot.render(<RouterProvider router={Route} />);
