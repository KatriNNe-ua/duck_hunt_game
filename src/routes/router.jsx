import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ErrorPage from "../page/ErrorPage";
import Page404 from "../page/Page404";
import { GameLazy, StartLazy } from "./lazy";


const routes = [
  {
    path: "/",
    Component: MainLayout,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        Component: StartLazy,
      },
      {
        path: "/game",
        Component: GameLazy,
      },
      {
        path: "*",
        Component: Page404,
      },
    ],
  },
];

const router = createBrowserRouter(routes);
export default router;
