import React, { useState } from "react";
import { IoPerson } from "react-icons/io5";
import Searchbar from "./Searchbar"; 
import { useCart } from "../context/CartContext";
import { FaHeart,FaCartShopping } from "react-icons/fa6";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount , cartPopup } = useCart(); // ✅ here
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      {/* Hamburger icon - shown only in mobile */}
      <div className="hamburger" onClick={toggleMenu}>
        &#9776;
      </div>

      {/* Logo */}
      <div className="logo-container">
        <Link to="/">
        <img className="logo" src="../image/logo2.png" alt="Logo" />
      </Link>
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        <li className="dropdown">
          <Link className="link" to="Lehengas">
            LEHENGAS
          </Link>
        
          <ul className="dropdown-menu">
            <li>
              <Link to="/Lehengas/ChaniyaCholi">CHANIYA CHOLI</Link>
            </li>

            <li>
              <Link to="/Lehengas/WeddingCollection">WEDDING COLLECTION</Link>
            </li>
            <li>
              <Link to="/Lehengas/CoordSetLehengas">CO-ORD SET LEHANGA</Link>
            </li>
          </ul>
        </li>
        
        <li className="dropdown">
          <Link to="/KurtasSets" className="link">
            KURTAS SETS
          </Link>
          <ul className="dropdown-menu">
            <li>
              <Link to="/KurtasSets/Anarkali">ANARKALI</Link>
            </li>

            <li>
              <Link to="/KurtasSets/Sharara">SHARARA</Link>
            </li>
            <li>
              <Link to="/KurtasSets/Velvate">VELVATE</Link>
            </li>
            </ul>
        </li>
        <li>
          <Link to="/COORDSet" className="link">
            CO-ORD SET
          </Link>
        </li>
        <li className="dropdown">
          <Link to="Sarees" className="link">
            SAREES
          </Link>
          <ul className="dropdown-menu">
            <li>
              <Link to="/Sarees/ReadyToWare">READY TO WARE</Link>
            </li>
            <li>
              <Link to="/Sarees/HandloomKhadiCotton">HANDLOOM KHADI COTTON</Link>
            </li>
            <li>
              <Link to="/Sarees/DesignerSaree">DESIGNER SAREES</Link>
            </li>
            <li>
              <Link to="/Sarees/ReadymadeBlouse">SAREE WITH READYMADE BLOUSE</Link>
            </li>
            <li>
              <Link to="/Sarees/MulCottonSaree">MUL COTTON SAREES</Link>
            </li>
            <li>
              <Link to="/Sarees/OrangeSilk">ORANGE SILK COLLECTION</Link>
            </li>
            <li>
              <Link to="/Sarees/YanaCottonSaree">YANA COTTON SILK</Link>
            </li>
             <li>
              <Link to="/Sarees/BandhaniSaree">BADHANI PRINT SAREES</Link>
            </li>
             <li>
              <Link to="/Sarees/FloralPrintSaree">FLORAL DIGITAL PRINT SAREES</Link>
            </li>
             
            </ul>
        </li>
        <li>
          <Link to="/Dupattas" className="link">
            NEW PRODUCTS
          </Link>
        </li>
        <li>
          <Link to="/Kurties" className="link">
            KURTIES
          </Link>
        </li>
        <li className="dropdown"> 
          <Link to="/GownCollection" className="link">
        GOWNS COLLECTION
        </Link>
        
        </li>
         
        <li>
          <Link to="/About" className="link">
            ABOUT
          </Link>
        </li>
        <li>
          <Link to="/Contact" className="link">
            CONTACT
          </Link>
        </li>
      </ul>

      {/* Navbar Icons */}
      <div className="navbar-icons">
       

        <Link to="/LoginPage" className="person-icon">
          <IoPerson />
        </Link>
      
          <Link to= ""  className="icon" >
            <FaHeart/>
          </Link>

          
          <Searchbar  className="icon" />
            
        <Link to="/ShoppingCart" className="shopping-icon">
          <FaCartShopping /> 
          {cartCount > 0 && (
    <span className="cart-badge">{cartCount}</span>
  )}         
       </Link> &nbsp;&nbsp;

         {cartPopup && (
    <div className="cart-popup">
      {cartPopup}
    </div>
    
  )}
      
      </div>
    </nav>
  );
}

export default Navbar;
