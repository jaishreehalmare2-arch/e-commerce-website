import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { FaStar } from "react-icons/fa";
import { FaTruck } from "react-icons/fa";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import { PiHeadsetFill } from "react-icons/pi";
import ProductCard from "./ProductCard";
import TestimonialCarousel from "./TestimonialCarousel";

 function Homepage() {
  return (
    <div>

 <div className="row">
        <div id="col-1" className="col-4" >
          {" "}
           Free Shipping &
          Return
        </div>
        <div id="col-2" className="col-4">
          {" "}
          20% Discount for all
          Dresses
        </div>
        <div id="col-3" className="col-4">
          {" "}
           20% Discount for
          Students
        </div>
      </div>


      <div
        id="carouselExampleRide"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="4000"
        style={{ position: "relative" }}
      >
        <div className="carousel-overlay"></div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="./image/a1.jpeg"
              className="d-block w-100"
              alt="Slide 1"
            />
            <div className="carousel-caption-custom">
              <p className="caption-subtitle bounce">
                * Only today we offer free shipping
              </p>
              <span className="caption-title bounce delay-title">
                FASHION TRENDS
              </span>
              <br />
              <br />
              <br />
              <button
                className="button1"
                onClick={(e) =>
                  e.currentTarget.classList.toggle("active-border")
                }
              >
                SHOW NOW
              </button>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="./image/a4.jpeg"
              className="d-block w-100"
              alt="Slide 2"
            />
            <div className="carousel-caption-custom">
              <p className="caption-subtitle bounce">
                * Only today we offer free shipping
              </p>
              <span className="caption-title bounce delay-title">
                SUMMER COLLECTION
              </span>
              <br />
              <br />
              <br />
              <button
                className="button2"
                onClick={(e) =>
                  e.currentTarget.classList.toggle("active-border")
                }
              >
                CHECK COLLECTION
              </button>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="./image/a1.jpeg"
              className="d-block w-100"
              alt="Slide 3"
            />
            <div className="carousel-caption-custom">
              <p className="caption-subtitle bounce">
                * Only today we offer free shipping
              </p>
              <span className="caption-title bounce delay-title">
                WOMEN FASHION
              </span>
              <br />
              <br />
              <br />
              <button
                className="button3"
                onClick={(e) =>
                  e.currentTarget.classList.toggle("active-border")
                }
              >
                CHECK COLLECTION
              </button>
            </div>
          </div>
        </div>

        <div className="vertical-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleRide"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleRide"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleRide"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>
      </div>

      <div className="devided-img">
        <div className="img-container">
          <img src="./image/a2.jpeg" alt="Lehengas" />
          <div className="overlay">
            <p className="overlay-subtitle">ON ACCESSORIES</p>
            <p className="overlay-text-large" style={{ fontWeight: "normal" }}>
              SALE <br /> 30%
            </p>
            <br />
            <br />
            {/* <button className="devider-button1">SHOP NOW</button> */}
            <button
              className="devider-button"
              onClick={(e) => e.currentTarget.classList.toggle("active-border")}
            >
              SHOP NOW
            </button>
          </div>
        </div>

        <div className="img-container">
          <img src="./image/a3.jpeg" alt="Kurtas" />
          <div className="overlay">
            <p className="overlay-subtitle">
              IN BAGS EXCEPTING THE NEW COLLECTION{" "}
            </p>
            <p className="overlay-text-large">
              DESIGNER <br /> BAGS
            </p>
            <br />

            <button
              className="devider-button"
              onClick={(e) => e.currentTarget.classList.toggle("active-border")}
            >
              SHOP NOW
            </button>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Left side image */}
        <div id="promo-section" className="col-6">
          <img
            src="./image/IMG_8468.JPG"
            width="100%"
            id="promo-section-img"
            alt="Promo"
          />
        </div>

        {/* Right side scroll container */}
        <div id="scroll-content" className="col-5">
          <div className="scroll-container">
            <div className="scroll-track">
              <img src="./image/bg1.jpg" alt="1" />
              <img src="./image/bg2.jpg" alt="2" />
              <img src="./image/bg4.jpg" alt="3" />
              <img src="./image/bg5.jpg" alt="4" />
              {/* Duplicate images for seamless scroll */}
              <img src="./image/bg1.jpg" alt="1" />
              <img src="./image/bg2.jpg" alt="2" />
              <img src="./image/bg4.jpg" alt="3" />
              <img src="./image/bg5.jpg" alt="4" />
            </div>
          </div>
        </div>
      </div>

      
      {/* why choose us section */}
      <div className="section-why-choose-us">
        <h2 className="hover-underline">
          Why  <span style={{ color: " #a80546" }}>Choose </span> Us ?
        </h2>
        <br />
        <br />
        <p style={{ color: "gray" }}>
          We don’t just sell products, we deliver experiences. Here’s why
          customers trust us.
        </p>
        <br />

        {/* cards code */}
        <div className="row-center">
          <div className="card-inner">
            <div className="icons">
              <FaStar />
            </div>
            <div className="card-text">Premium Quality</div>
            <div className="card-line">
              Every product is crafted with utmost care and quality materials.
            </div>
          </div>
          <div className="card-inner">
            <div className="icons">
              <FaTruck />
            </div>
            <div className="card-text">Fast Delivery</div>
            <div className="card-line">
              We ensure your orders reach you quickly and safely.
            </div>
          </div>
          <div className="card-inner">
            <div className="icons">
              <IoShieldCheckmarkOutline />
            </div>
            <div className="card-text">Trusted Service</div>
            <div className="card-line">
              Thousands of happy customers trust our commitment to excellence.
            </div>
          </div>
          <div className="card-inner">
            <div className="icons">
              <PiHeadsetFill />
            </div>
            <div className="card-text">24/7 Support</div>
            <div className="card-line">
              Our support team is always ready to help you anytime, anywhere.
            </div>
          </div>
        </div>
      </div>
      <br />
      {/* flyer wrapper */}
      <div className="container-fluid p-0">
        <div className="flyer-wrapper">
          <div className="row-flyer-wrapper">
            <div className="row-flyer-wrapper-text">
              Welcome  <span className="flyer-two-text">Spring</span> with Joy &{" "}
              <span className="flyer-two-text">Reflaction</span> 
            </div>
            <div className="row-flyer-wrapper-line">
              Celebrate the spirit of Easter with love, hope, and togetherness.
              Dive into the season of renewal with heartfelt traditions.
            </div>
          </div>
        </div>
      </div>
      <br />
      <br />

      {/* scroll content 2 */}
      <div className="scroll-wrapper">
        <div className="scroll-container2">
          <div className="scroll-track2">
            <img src="./image/bg1.jpg" alt="1" />
            <img src="./image/bg2.jpg" alt="2" />
            <img src="./image/bg4.jpg" alt="3" />
            <img src="./image/bg5.jpg" alt="4" />

            <img src="./image/bg1.jpg" alt="1" />
            <img src="./image/bg2.jpg" alt="2" />
            <img src="./image/bg4.jpg" alt="3" />
            <img src="./image/bg5.jpg" alt="4" />
          </div>
        </div>
      </div>
      <br />
      <br />

      <div className="section-heading">
        NEW <span className="highlight">ARRIVALS</span>
      </div>

      <div className="product-section">
        <ProductCard
           productId={1}
          image="./image/cart.jpg"
          title="Pink lavender round neck kurta set"
          basePrice={2149}
        />
        <ProductCard
           productId={2}
          image="./image/cart2.jpg"
          title="Embroidered thread work anarkali kurta set"
          basePrice={2699}
        />
        <ProductCard
         productId={3}
          image="./image/cart3.jpg"
          title="Pink floral co-ord with plazo set"
          basePrice={1200}
        />
      </div>

      <div className="product-section">
        <ProductCard
         productId={4}
          image="./image/cart4.jpg"
          title="Black pure cotton kurta set with dupatta"
          basePrice={1549}
        />
        <ProductCard
         productId={5}
          image="./image/cart5.jpg"
          title="Aqua blue color co-ord set with beautiful work"
          basePrice={1199}
        />
        <ProductCard
         productId={60}
          image="./image/cart6.jpg"
          title="Sliveless olive green co-ord set"
          basePrice={1199}
        />
      </div>
      <br />
      <br/>

      {/* offer content */}
      <div className="container-fluid p-0">
        <div className="offer-wrapper">
          <div className="offer-content">
            <p className="offer-content-text">
              NEWLY ARRIVED TRENDING{" "}
              <span style={{ color: " #e13577ff" }}>KURTIES</span>{" "}
            </p>
            <p
              style={{
                fontSize: "20px",
                fontWeight: "600",
                color: "#cbc5c5ff",
              }}
            >
              *Free shiping until 25 December 2017
            </p>
            <span className="offer-content-text2">Rs. 3000</span>
            &nbsp;&nbsp;&nbsp;{" "}
            <span style={{ color: "#e13577ff", fontSize: "35px" }}>
              {" "}
              Rs.1299
            </span>
            <br />
            <button
              className="offer-content-button"
              onClick={(e) => e.currentTarget.classList.toggle("active-border")}
            >
              SHOP NOW
            </button>
          </div>
        </div>
      </div>
      <br /><br/>

      {/* before footer */}
      <div className="before-footer">
        <span className="before-footer-text">TASTIMONIALS</span>
      </div>
      <TestimonialCarousel />

      
   



    </div>
  );
}
export default Homepage;
