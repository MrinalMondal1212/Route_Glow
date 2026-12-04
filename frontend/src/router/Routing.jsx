import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "../layout/Mainlayout";
import Home from "../pages/Home";
import ExploreBuses from "../pages/ExploreBuses";
import SelectSeats from "../components/SelectSeats";
import PassengerDetails from "../components/PassengerDetails";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import CompanyRegister from "../pages/CompanyRegister";
import CompanyDashboard from "@/pages/company/CompanyDashboard";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import CreateBus from "@/pages/company/CreateBus";
import CompanyLayout from "@/layout/CompnayLayout";
import MyBuses from "@/pages/company/MyBuses";
import AllBuses from "@/pages/admin/AllBuses";
import AdminLayout from "@/layout/AdminLayout";
import AllUser from "@/pages/admin/AllUser";
import AllCompany from "@/pages/admin/AllCompany";
import CreateTrip from "@/components/company/CreateTrip";
import ManageTrips from "@/pages/company/ManageTrips";
import EditBus from "@/components/company/EditBus";
import UpdateBus from "@/pages/company/UpdateBus";
import EditTrips from "@/pages/company/EditTrips";
import UpdateTrips from "@/pages/company/UpdateTrips";
import ReviewBooking from "@/pages/ReviewBooking";
import Payment from "@/pages/Payment";
import MyBookings from "@/pages/MyBookings";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";

const Routing = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "buses",
        element: <ExploreBuses />,
      },
      {
        path: "select-seats",
        element: <SelectSeats />,
      },
      {
        path: "passenger-details",
        element: <PassengerDetails />,
      },
      {
        path: "review-booking",
        element : <ReviewBooking/>
      },
      {
        path: "payment",
        element : <Payment/>
      },
      {
        path: "my-bookings",
        element : <MyBookings/>
      },
      {
        path: "services",
        element : <Services/>
      },
      {
        path: "contact",
        element : <Contact/>
      }
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/company-register",
    element: <CompanyRegister />,
  },
  // admin dashboard
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        path: "dashboard",
        element: <AdminDashboard />,
      },
      {
        path: "allbuses",
        element: <AllBuses />,
      },
      {
        path: "allUser",
        element: <AllUser />,
      },
      {
        path: "allCompany",
        element: <AllCompany />,
      },
    ],
  },
  {
    path: "/company",
    element: <CompanyLayout />,
    children: [
      {
        path: "dashboard",
        element: <CompanyDashboard />,
      },
      {
        path: "create-bus",
        element: <CreateBus />,
      },
      {
        path: "my-buses",
        element: <MyBuses />,
      },
      {
        path: "trips",
        element: <CreateTrip />,
      },
      {
        path: "my-buses/:busId/trips",
        element: <ManageTrips />,
      },
      {
        path: "edit-bus",
        element: <EditBus />,
      },
      {
        path: "edit-bus/:id",
        element: <UpdateBus />,
      },
      {
        path: "edit-trips",
        element: <EditTrips />,
      },
      {
        path: "edit-trips/:id",
        element: <UpdateTrips />,
      },
    ],
  },
]);

export default Routing;
