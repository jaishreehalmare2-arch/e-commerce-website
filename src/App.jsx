
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import SearchResults from "./components/SearchResults";
import Homepage from "./Homepage";
import Signup from "./pages/Signup";
import LoginProfile from "./pages/LoginProfile";
import Lehengas from "./pages/Lehengas";
import KurtasSets from "./pages/KurtasSets";
import COORDSet from "./pages/COORDSet";
import Sarees from "./pages/Sarees"
import BandhaniSaree from "./pages/BandhaniSaree";
import DesignerSaree from "./pages/DesignerSaree";
import FloralPrintSaree from "./pages/FloralPrintSaree";
import HandloomKhadiCotton from "./pages/HandloomKhadiCotton";
import MulCottonSaree from "./pages/MulCottonSaree";
import OrangeSilk from "./pages/OrangeSilk";
import ReadymadeBlouse from "./pages/ReadymadeBlouse";
import ReadyToWare from "./pages/ReadyToWare";
import YanaCottonSaree from "./pages/YanaCottonSaree"; 
import Dupattas from "./pages/Dupattas";
import Kurties from "./pages/Kurties";
import About from "./pages/About";
import Anarkali from "./pages/Anarkali";
import Sharara from "./pages/Sharara";
import Velvate from "./pages/Velvate";
import Contact from "./pages/Contact";
import GownCollection from "./pages/GownCollection"
import CoordSetLehengas from "./pages/CoordSetLehengas";
import WeddingCollection from "./pages/WeddingCollection";
import ChaniyaCholi from "./pages/ChaniyaCholi";
import LoginPage from "./pages/LoginPage";
import ShoppingCart from "./pages/ShoppingCart"
import { FaCaretUp } from "react-icons/fa6";
import { useState, useEffect } from "react";
import "./index.css";
import "./components/CartPopup.css";
import ProductDetail from "./pages/ProductDetail";
import "./ProductCard.css";
import "./pages/ProductDetail.css";
import Dashboard from "./Dashboard";
import AddProductPage from "./AddProductPage";
import PrivateRoute from "./routes/PrivateRoute";
import DashboardLogin from "./DashboardLogin";
import CartPopup from "./components/CartPopup";
import AdminReviewsPage from "./pages/AdminReviewsPage";
import Reviews from "./pages/Reviews";
import Products from "./Products";

function AppWrapper() {
  const location = useLocation();
  const [showButton, setShowButton] = useState(false);

  // Hide navbar/footer/marquee only on login and signup pages
  const hideOnAuthPages = location.pathname === "/LoginPage" ||
   location.pathname === "/Signup" || 
   location.pathname === "/Dashboard"||
   location.pathname=== "/dashboard"||
   location.pathname=== "/DashboardLogin";

  // Scroll-to-top button logic
  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

return (
    <>
      {/* Top Marquee */}
      <div className={hideOnAuthPages ? "auth-layout" : "main-layout"}></div>
      {!hideOnAuthPages && (
        <div className="top-marque">
          <div className="marquee-track">
            <span className="marque-text">
              &nbsp; &nbsp; COD Available upto Rs.5000/- | Use Code- RAKHI10 For EXTRA 10% OFF |
              FREE SHIPPING on Prepaid Orders above Rs.899 
            </span>
          </div>
        </div>
      )}

      {/* Navbar */}
      {!hideOnAuthPages && <Navbar />}

       <CartPopup />


      {/* Main Routes */}
      <Routes>
        <Route path="/LoginPage" element={<LoginPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/AddProductPage" element={<AddProductPage />} />
        <Route path="/" element={<Homepage />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/Lehengas" element={<Lehengas/>} />
        <Route path="Lehengas/ChaniyaCholi" element={<ChaniyaCholi />} />
        <Route path="Lehengas/CoordSetLehengas" element={< CoordSetLehengas />} />
        <Route path="Lehengas/WeddingCollection" element={<WeddingCollection />} />
        <Route path="/KurtasSets" element={< KurtasSets/>} />
        <Route path="KurtasSets/Anarkali" element={<Anarkali />} />
        <Route path="KurtasSets/Sharara" element={<Sharara />} />
        <Route path="KurtasSets/Velvate" element={<Velvate/>} />
        <Route path="/COORDSet" element={<COORDSet />} />
        <Route path="Sarees" element={< Sarees/>} />
        <Route path="/Sarees/ReadyToWare" element={<ReadyToWare />}/>
        <Route path="/Sarees/HandloomKhadiCotton" element={<HandloomKhadiCotton  />}/>
        <Route path="/Sarees/DesignerSaree" element={<DesignerSaree />}/>
        <Route path="/Sarees/ReadymadeBlouse" element={<ReadymadeBlouse />}/>
        <Route path="/Sarees/MulCottonSaree" element={<MulCottonSaree />}/>
        <Route path="/Sarees/OrangeSilk" element={<OrangeSilk />}/>
        <Route path="/Sarees/YanaCottonSaree" element={<YanaCottonSaree />}/>
        <Route path="/Sarees/BandhaniSaree" element={<BandhaniSaree />}/>
        <Route path="/Sarees/FloralPrintSaree" element={<FloralPrintSaree />}/>
        <Route path="/Dupattas" element={<Dupattas />} />
        <Route path="/Kurties" element={<Kurties />} />
        <Route path="/GownCollection" element={<GownCollection />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/DashboardLogin" element={<DashboardLogin />} />
        <Route path="/AdminReviewsPage"  element={<AdminReviewsPage/>}/>
        <Route path="/Reviews"  element={<Reviews/>}/>
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/" element={<Products/>}/>
        <Route path="/LoginProfile" element=
        {<PrivateRoute><LoginProfile /></PrivateRoute>}/> 

        <Route path="/dashboard" element={<PrivateRoute> <Dashboard />
        </PrivateRoute> } />
        <Route path="/ShoppingCart" element={<ShoppingCart />}/>

      </Routes>

      {/* Footer */}
      {!hideOnAuthPages && (
        <footer>
          <div className="footer-container">
            {/* Logo */}
            <div className="footer-logo">
              <img
                src="/image/logo2.png"
                alt="INA Boutique Logo"
                width="230"
                height="70"
                style={{ objectFit: "contain", backgroundColor: "white" }}
              />
              <p>
                {" "}
                &nbsp; © 2025 All rights reserved <br />
                &nbsp; By INA BOUTIQUE{" "}
              </p>
            </div>

            {/* Footer Links */}
            <div className="footer-links">
              <div className="footer-column">
                <h4>Quick Links</h4>
                <p href="#">About Us</p>
                <p href="#">FAQ</p>
                <p href="#">Return</p>
                <p href="#">Contact</p>
              </div>

              <div className="footer-column">
                <h4>Account</h4>
                <p>My pccount</p>
                <p>Privacy & Policy</p>
                <p>Terms & Conditions</p>
                <p>Payment & Declaration</p>
              </div>

              <div className="footer-column">
                <h4>About INA Boutique</h4>
                <p >
                  Where elegance meet intention,
                  <br /> and every piece tells a story.
                </p>
                <p>Ina Boutique – Design to Define You</p>
                <p>Twitter</p>
              </div>
            </div>
          </div>

          {/* Bottom Text */}
          <div className="footer-bottom">
            <p>© 2025 INA BOUTIQUE. All Rights Reserved.</p>
          </div>
        </footer> )}
      

      {/* Scroll-to-top button */}
      {showButton && (
        <button onClick={scrollToTop} className="scroll-up-btn">
          <FaCaretUp size={24} />
        </button>
      )}
    </>
  );
}
       
// Wrap App with BrowserRouter
function App() {
  return <AppWrapper />;
}

export default App;
