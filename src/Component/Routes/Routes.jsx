import { createBrowserRouter } from "react-router";
import MyLayout from "../Layouts/MyLayout";
import Home from "../Pages/Home";
import AllProducts from "../Pages/AllProducts";


export const router = createBrowserRouter([
    {
        path: "/",
        Component: MyLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: "/allProducts",
                Component: AllProducts
            }
        ]
    }

])