import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Restaurants from "./pages/Restaurants";
import RestaurantDetails from "./pages/RestaurantDetails";
import BookReservation from "./pages/BookReservation";
import MyReservations from "./pages/MyReservations";
import CustomerDashboard from "./pages/CustomerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Notifications from "./pages/Notifications";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdminReservations from "./pages/AdminReservations";
import AddRestaurant from "./pages/AddRestaurant";
import AddTable from "./pages/AddTable";
function App() {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/restaurants" element={<Restaurants />} />
      <Route path="/restaurants/:id" element={<RestaurantDetails />} />
      <Route path="/book" element={<BookReservation />} />
      <Route path="/my-reservations" element={<MyReservations />} />
      <Route path="/customer-dashboard" element={<CustomerDashboard />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="*" element={<NotFound />} />
      <Route
  path="/admin-reservations"
  element={<AdminReservations />}
/>
<Route
path="/add-restaurant"
element={<AddRestaurant />}
/>
<Route
  path="/restaurants/:id/add-table"
  element={<AddTable />}
/>
    </Routes>
    <Footer />
    </>
  );
}

export default App;