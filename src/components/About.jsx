import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import icon1 from '../assets/images/a.jpg';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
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

  
   
    
   <section className="py-5">
  <div className="container" data-aos="fade-up">
    <h1 className="fw-bold text-center mb-4">About Us</h1>
    <p className="text-center mx-auto mb-5" style={{ maxWidth: "850px" }}>
      At <strong>Lacemuse</strong>, lingerie isn’t just a piece of clothing — it is an emotion,
      a celebration of femininity, and a reflection of self-love.  
      We design intimate wear that lets every woman embrace her shape with
      confidence, elegance, and timeless comfort. From everyday essentials to
      luxury collections, our pieces are crafted to make you feel beautiful —
      not just on the outside, but within.
    </p>

    <div className="row g-4 align-items-center">
      <div className="col-lg-6">
        <img src={icon1} className="img-fluid rounded shadow" alt="Lacemuse Story" />
      </div>

      <div className="col-lg-6">
        <h3 className="fw-semibold">Our Story</h3>
        <p className="text-muted">
          Lacemuse was founded with one powerful belief — every woman deserves lingerie
          that fits her lifestyle and celebrates her individuality. We set out to
          break the stereotype of uncomfortable, unrealistic lingerie and created
          pieces that blend comfort, confidence, and couture design in perfect harmony.
        </p>

        <h3 className="fw-semibold mt-4">Why Women Love Lacemuse</h3>
        <ul className="text-muted list-unstyled">
          <li>✔ Ultra-soft fabrics that feel luxurious on the skin</li>
          <li>✔ Adaptive fit — designed for real bodies, every size, every curve</li>
          <li>✔ Long-lasting comfort with breathable, skin-friendly materials</li>
          <li>✔ Craftsmanship that blends modern silhouettes with timeless elegance</li>
          <li>✔ Collections for every mood — daily comfort, bridal, romantic, and bold</li>
        </ul>
      </div>
    </div>

    <div className="mt-5 text-center">
      <h2 className="fw-bold">Our Commitment</h2>
      <p className="mx-auto text-muted" style={{ maxWidth: "750px" }}>
        We are committed to redefining the lingerie experience — beyond trends, beyond
        stereotypes, and beyond sizes. Every piece is thoughtfully designed to help
        you feel empowered in your own skin, every day, every moment.  
        Because at Lacemuse, we don’t just design lingerie — we design confidence.
      </p>
    </div>

    <div className="text-center mt-4">
      <Link to="/shop" className="btn btn-danger px-4 py-2 fw-bold">
        Explore Collection
      </Link>
    </div>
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
  
  export default About;
  