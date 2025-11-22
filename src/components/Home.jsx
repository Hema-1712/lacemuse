import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import img1 from '../assets/images/m1.webp';
import img2 from '../assets/images/m2.webp';
import img3 from '../assets/images/m3.webp';
import img4 from '../assets/images/h1.avif';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



 

  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: '#873E5E' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        LACEMUSE
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
        </li>
      
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-white d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-white d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        <li className="nav-item mx-2 py-2">
          <a href="tel:+919442482810" className="btn btn-success">
            📞 Call Us: +91 9442482810
          </a>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

  {/* Hero Carousel with Only Images */}
      <div id="heroCarousel" className="carousel slide" data-bs-interval="false">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
       

        </div>

        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={img1} className="d-block w-100" alt="Slide 1"/>
          </div>

          <div className="carousel-item">
                        <img src={img2} className="d-block w-100" alt="Slide 1"/>

          </div>
 <div className="carousel-item">
                        <img src={img3} className="d-block w-100" alt="Slide 1"/>

          </div> 
          
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

    
   
   
  <div className="container mt-5 mb-5 bg-warning text-center text-white" data-aos="fade-up">
    <h1 className="fw-bold display-4 mb-3">Feel Beautiful. Feel Confident.</h1>
    <p className="lead mb-4">
      Discover luxury lingerie designed for elegance, comfort, and the perfect fit — made for every woman, every shape, every moment.
    </p>
    <Link to="/shop" className="btn btn-danger fw-bold ">Shop Now</Link>
  </div>


{/* WHY CHOOSE US */}
<section className="py-5">
  <div className="container text-center">
    <h2 className="fw-bold mb-4">Why You'll Love Lacemuse</h2>
    <div className="row g-4">
      <div className="col-md-3">
        <i className="bi bi-heart-fill text-danger fs-1"></i>
        <h5 className="fw-semibold mt-2">Comfort First</h5>
        <p className="text-muted small">Soft, breathable fabrics made for all-day comfort.</p>
      </div>
      <div className="col-md-3">
        <i className="bi bi-stars text-danger fs-1"></i>
        <h5 className="fw-semibold mt-2">Premium Designs</h5>
        <p className="text-muted small">Where luxury aesthetics meet everyday wear.</p>
      </div>
      <div className="col-md-3">
        <i className="bi bi-person-hearts text-danger fs-1"></i>
        <h5 className="fw-semibold mt-2">Perfect Fit for Every Body</h5>
        <p className="text-muted small">Inclusive sizes crafted for real women and real curves.</p>
      </div>
      <div className="col-md-3">
        <i className="bi bi-shield-check text-danger fs-1"></i>
        <h5 className="fw-semibold mt-2">Guaranteed Quality</h5>
        <p className="text-muted small">Durable stitching & long-lasting feel wash after wash.</p>
      </div>
    </div>
  </div>
</section>
<section className="py-5">
  <div className="container">
    <h2 className="fw-bold text-center mb-4">Shop by Category</h2>
    <div className="row g-4">
      <div className="col-md-3"><a href="/shop" className="category-card">Bras</a></div>
      <div className="col-md-3"><a href="/shop" className="category-card">Panties</a></div>
      <div className="col-md-3"><a href="/shop" className="category-card">Nightwear</a></div>
      <div className="col-md-3"><a href="/shop" className="category-card">Shapewear</a></div>
    </div>
  </div>
</section>

{/* TRENDING PRODUCTS */}
<section className="py-5 bg-light">
  <div className="container text-center" data-aos="fade-up">
    <h2 className="fw-bold mb-3">Our Vision & Mission</h2>
    <p className="mx-auto text-muted" style={{ maxWidth: "850px" }}>
      Our vision is simple — to redefine how lingerie makes women feel. At Lacemuse,
      we are dedicated to ensuring that every woman experiences comfort, confidence,
      and body positivity every day.
    </p>
    <p className="mx-auto text-muted mt-3" style={{ maxWidth: "780px" }}>
      Our mission is to create high-quality lingerie that suits real bodies,
      promotes self-love, and empowers women to own their uniqueness — because
      confidence is the greatest beauty of all.
    </p>
  </div>
</section>
<div className="container">
                          <img src={img4} className="img-fluid" alt="image"/>

</div>
{/* TESTIMONIALS */}
<section className="py-5">
  <div className="container">
    <h2 className="fw-bold text-center mb-4">What Our Customers Say</h2>
    <div className="row g-4">
      <div className="col-md-4">
        <div className="p-4 border rounded shadow-sm h-100">
          <p className="text-muted">'The most comfortable lingerie I've ever worn. Soft, supportive, and stunning!'</p>
          <h6 className="fw-semibold text-danger mt-2">— Priya Sharma</h6>
        </div>
      </div>
      <div className="col-md-4">
        <div className="p-4 border rounded shadow-sm h-100">
          <p className="text-muted">'Finally, a brand that celebrates real body curves. I feel confident every day.'</p>
          <h6 className="fw-semibold text-danger mt-2">— Aanya Kapoor</h6>
        </div>
      </div>
      <div className="col-md-4">
        <div className="p-4 border rounded shadow-sm h-100">
          <p className="text-muted">'The quality is premium and worth every penny. Highly recommend!'</p>
          <h6 className="fw-semibold text-danger mt-2">— Rhea Verma</h6>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="py-5  text-white text-center">
  <div className="container" data-aos="zoom-in">
    <h2 className="fw-bold mb-3">Enjoy Exclusive Shopping Benefits</h2>
    <div className="row g-4 mt-3">
      <div className="col-md-3"><p className="fw-semibold">Free Shipping on ₹999+</p></div>
      <div className="col-md-3"><p className="fw-semibold">Easy 7-Day Returns</p></div>
      <div className="col-md-3"><p className="fw-semibold">Secure Online Payments</p></div>
      <div className="col-md-3"><p className="fw-semibold">24/7 Customer Support</p></div>
    </div>
  </div>
</section>

{/* NEWSLETTER */}
<section className="py-5 bg-warning text-white text-center">
  <div className="container">
    <h2 className="fw-bold mb-2">Join Our Luxury Club</h2>
    <p className="text-light mb-4">Exclusive offers, early launches & surprise discounts — straight to your inbox.</p>
    <form className="d-flex justify-content-center">
      <input type="email" className="form-control w-50 me-2" placeholder="Enter your email" />
      <button type="submit" className="btn btn-danger fw-bold">Subscribe</button>
    </form>
  </div>
</section>

    
     
  
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               LACEMUSE
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
              <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>LACEMUSE &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Home;
  