import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import './index.css'
import App from './App.tsx'
import ErrorPage from '@/components/Error.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement:  <ErrorPage />
  },
]);

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router}/>
)
