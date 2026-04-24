import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import HomePage from "../pages/HomePage";
import Counter from "../pages/Counter";
// import ProductDetails from "../pages/ProductDetails";
import ErrorPage from "../pages/ErrorPage";
import Contact from "../pages/Contact/Contact";
import ImagePage from "../pages/ImagePage/ImagePage";
import ComponentA from "../pages/Prop/ComponentA";
import { lazy, Suspense } from "react";

const ProductDetails = lazy(() => import("../pages/ProductDetails"));

const Route = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />, // Navbar , Footer , Outlet
    children: [
      {
        path: "/",
        element: <HomePage />, // Hersection, ProductSection
      },
      {
        path: "/counter",
        element: <Counter />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/images",
        element: <ImagePage />,
      },
      {
        path: "/productDetail/:id",
        element: (
          <Suspense fallback={"<<<<Loading>>>>>"}>
            <ProductDetails />
          </Suspense>
        ),
      },
      {
        path: "/props",
        element: <ComponentA />,
      },
    ],
    errorElement: <ErrorPage />,
  },
]);

export default Route;
