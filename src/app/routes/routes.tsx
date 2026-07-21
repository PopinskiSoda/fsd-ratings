import { createBrowserRouter } from "react-router";
import { CoursePage, HomePage } from '../../pages'
import { Layout } from "../layout/Layout";

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, element: <HomePage /> },
    //   { path: 'community', element: <a>Community</a> },
      { path: ':category', element: <CoursePage /> },
    //   { path: 'article', children: [
    //     { path: ':alias', element: <a>Article</a>}
    //   ]},
    //   { path: 'profile', children: [
    //     { index: true, element: <a>Profile</a> },
    //     { path: 'edit', element: <a>Edit Profile</a> }
    //   ]},
    ],
  },
])
