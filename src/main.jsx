import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from './Component/Root/Root.jsx';
import Body from './Component/Body/Body.jsx';
import Twelve from './Component/Twelve/Twelve.jsx';
import Error from './Component/Body/Error.jsx';
import Details from './Component/Body/Details.jsx';
import Twodetails from './Component/Body/Twodetails.jsx';
import Installation from './Component/Body/Installation.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error></Error>,
    children: [{
      index: true,
      path: "/",
      loader: () => fetch('/public.json'),
      Component: Body,

    },
    {

      path: "/twodetails/:id",
      loader: () => fetch('/public.json'),
      Component: Twodetails,

    },

    {
      path: '/bookdetails',
      loader: () => fetch('/Twelve.json'),
      Component: Twelve
    },
    {
      path: '/details/:id',
      loader: () => fetch('/Twelve.json'),
      Component: Details
    },
    {
      path: "/installed-apps",
      loader: () => fetch('/public.json'),
      Component: Installation,

    },
    {
      path: "/installed-apps",
      loader: () => fetch('/Twelve.json'),
      Component: Installation,

    }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
