import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import { Home, Play, Lessons } from './pages';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Layout>
        <Home />
      </Layout>
    ),
  },
  {
    path: '/play',
    element: (
      <Layout>
        <Play />
      </Layout>
    ),
  },
  {
    path: '/lessons',
    element: (
      <Layout>
        <Lessons />
      </Layout>
    ),
  },
  {
    path: '*',
    element: (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
          <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">Page Not Found</h2>
          <p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
          <a
            href="/"
            className="btn-primary"
          >
            Go Home
          </a>
        </div>
      </Layout>
    ),
  },
]);

const Router = () => <RouterProvider router={router} />;

export default Router;
