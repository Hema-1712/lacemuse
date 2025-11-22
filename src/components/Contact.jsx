import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Contact() {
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
    <h1 className="fw-bold text-center mb-3">Get in Touch</h1>
    <p className="text-center mx-auto mb-5" style={{ maxWidth: "820px" }}>
      Whether you have questions about sizing, collections, orders or collaborations — 
      we’re always here for you. At <strong>Lacemuse</strong>, we value every customer 
      and ensure a smooth and comfortable shopping experience from start to finish.
    </p>

    <div className="row g-4">
      {/* Contact Details */}
      <div className="col-lg-5">
        <div className="p-4 rounded shadow" style={{ backgroundColor: "#FFF3F8" }}>
          <h4 className="fw-bold mb-3">Contact Information</h4>
          <p className="mb-2"><strong>📧 Email:</strong> support@lacemuse.com</p>
          <p className="mb-2"><strong>📞 Phone:</strong> +91 94424 82810</p>
          <p className="mb-4"><strong>📍 Address:</strong> Lacemuse Studio, Coimbatore, Tamil Nadu, India</p>

          <h5 className="fw-semibold mb-3">Customer Support Hours</h5>
          <ul className="list-unstyled">
            <li>🕘 Monday – Saturday: 9:00 AM – 8:00 PM</li>
            <li>🕔 Sunday: Email support only</li>
          </ul>

          <div className="mt-4">
            <h5 className="fw-semibold">Follow Us</h5>
            <div className="d-flex gap-3 fs-4 mt-2">
              <i className="bi bi-instagram"></i>
              <i className="bi bi-facebook"></i>
              <i className="bi bi-whatsapp"></i>
              <i className="bi bi-pinterest"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="col-lg-7">
        <div className="p-4 rounded shadow">
          <h4 className="fw-bold mb-3">Send Us a Message</h4>
          <form>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Full Name</label>
                <input type="text" className="form-control" placeholder="Enter your name" required />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">Email Address</label>
                <input type="email" className="form-control" placeholder="Enter your email" required />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Phone Number</label>
              <input type="tel" className="form-control" placeholder="Enter your phone number" />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Message</label>
              <textarea
                className="form-control"
                rows="6"
                placeholder="Tell us how we can help you..."
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-danger px-4 py-2 fw-bold">
              Send Message
            </button>
          </form>
        </div>
      </div>
       {/* Google Map */}
          <div className="col-lg-6" data-aos="fade-left">
            <h3 className="fw-bold mb-3">Our Location</h3>
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.112!2d80.1532!3d13.0187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2zMTPCsDAxJzA3LjMiTiA4MMKwMDknMjkuNiJF!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%" height="350" style={{ border: 0 }} allowFullScreen="" loading="lazy">
            </iframe>
          </div>
    </div>

    <div className="text-center mt-5">
      <p className="text-muted mb-1">We usually respond within 12–24 hours.</p>
      <p className="fw-semibold">Your comfort, privacy, and satisfaction are always our priority 🤍</p>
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
  
  export default Contact;
  