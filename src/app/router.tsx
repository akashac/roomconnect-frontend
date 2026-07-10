import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProtectedRoute } from '@/components/ui/ProtectedRoute';
import { CreateListingPage } from '@/pages/CreateListingPage';
import { FavoritesPage } from '@/pages/FavoritesPage';
import { ListingDetailsPage } from '@/pages/ListingDetailsPage';
import { ListingsPage } from '@/pages/ListingsPage';
import { LoginPage } from '@/pages/LoginPage';
import { MessagesPage } from '@/pages/MessagesPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { RegisterPage } from '@/pages/RegisterPage';

export const router = createBrowserRouter([
  { path: '/', element: <AppLayout />, children: [
    { index: true, element: <HomePage /> },
    { path: 'listings', element: <ListingsPage /> },
    { path: 'listings/:id', element: <ListingDetailsPage /> },
    { path: 'login', element: <LoginPage /> },
    { path: 'register', element: <RegisterPage /> },
    { element: <ProtectedRoute />, children: [
      { path: 'listings/new', element: <CreateListingPage /> },
      { path: 'favorites', element: <FavoritesPage /> },
      { path: 'messages', element: <MessagesPage /> },
      { path: 'profile', element: <ProfilePage /> },
    ] },
    { path: '*', element: <NotFoundPage /> },
  ] },
]);
