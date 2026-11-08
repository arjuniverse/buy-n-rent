import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AuthLayout from './layouts/AuthLayout';
import ProtectedRoute from './components/routing/ProtectedRoute';
import ScrollToTop from './components/routing/ScrollToTop';
import Home from './pages/Home';
import Explore from './pages/Explore';
import ListingDetails from './pages/ListingDetails';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AddListing from './pages/AddListing';
import Dashboard from './pages/Dashboard';
import Messages from './pages/Messages';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="/explore" element={<Explore mode="all" />} />
          <Route path="/buy" element={<Explore mode="buy" />} />
          <Route path="/rent" element={<Explore mode="rent" />} />
          <Route path="/listing/:id" element={<ListingDetails />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/add-listing" element={<AddListing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/messages" element={<Messages />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
