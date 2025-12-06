import { Outlet } from "react-router";
import Footer from "../pages/Shared/Footer/Footer";
import Navbar from "../pages/Shared/Navbar/Navbar";
import Home from "../pages/Home/Home/Home";

const RootLayout = () => {
  return (
    <div className="bg-base-200">
      <div className="container mx-auto pt-3">
        <Navbar />
        <Outlet>
          <Home />
        </Outlet>
        <Footer />
      </div>
    </div>
  );
};

export default RootLayout;
