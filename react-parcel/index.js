import React from "react";
import ReactDOM from "react-dom/client";

const HeadingReactElement = React.createElement(
  "h1",
  { id: "heading" },
  "Hello React Developers",
);
const ReactRoot = ReactDOM.createRoot(document.getElementById("root"));
ReactRoot.render(HeadingReactElement);
