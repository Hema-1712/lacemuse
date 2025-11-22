import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



 
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [showToast, setShowToast] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowToast(true);
    setForm({ name: "", email: "", message: "" }); // Clear form
  };

  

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

  
   


         
        
        {/* HEADER */}
      <section className="py-5 bg-light text-center">
        <h1 className="fw-bold" data-aos="fade-down">Help & Support</h1>
        <p className="text-muted">
          We're always here to help. Choose a support topic below or contact us anytime.
        </p>
      </section>

      <div className="container py-5">
        {/* SUPPORT CATEGORIES */}
        <h3 className="fw-bold mb-4">What do you need help with?</h3>
        <div className="row g-4 mb-5">
          {[
            "Order & Delivery Issues",
            "Size & Fitting Help",
            "Returns & Exchange",
            "Payment & Refund",
            "Shipping & Tracking",
          ].map((item, index) => (
            <div className="col-md-4" key={index} data-aos="fade-up">
              <div className="card shadow-sm p-4 h-100">
                <h5 className="fw-bold">{item}</h5>
                <p className="text-muted" style={{ fontSize: "15px" }}>
                  Find solutions and common questions answered here.
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ ACCORDION */}
        <h3 className="fw-bold text-center mb-4">Frequently Asked Questions</h3>
        <div className="accordion mb-5" id="supportFAQ">

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button fw-semibold" data-bs-toggle="collapse" data-bs-target="#faq1">
                My lingerie doesn’t fit right. Can I exchange it?
              </button>
            </h2>
            <div id="faq1" className="accordion-collapse collapse">
              <div className="accordion-body">Yes, we provide size exchanges within 7 days of delivery.</div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button fw-semibold collapsed" data-bs-toggle="collapse" data-bs-target="#faq2">
                How long will shipping take?
              </button>
            </h2>
            <div id="faq2" className="accordion-collapse collapse">
              <div className="accordion-body">Orders are delivered within 3 – 7 business days depending on your location.</div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button fw-semibold collapsed" data-bs-toggle="collapse" data-bs-target="#faq3">
                How can I track my order?
              </button>
            </h2>
            <div id="faq3" className="accordion-collapse collapse">
              <div className="accordion-body">You will receive a tracking link via SMS and email once shipped.</div>
            </div>
          </div>

        </div>

        {/* SUPPORT CONTACT CARDS */}
        <h3 className="fw-bold text-center mb-4">Still need help? Contact us</h3>
        <div className="row g-4 justify-content-center mb-5">
          
          <div className="col-md-4" data-aos="zoom-in">
            <div className="card shadow-sm p-4 h-100 text-center">
              <h5 className="fw-bold">📧 Email Support</h5>
              <p className="text-muted mb-1">Support Response: 1 – 6 hours</p>
              <p className="fw-semibold">support@lacemuse.com</p>
            </div>
          </div>

          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="200">
            <div className="card shadow-sm p-4 h-100 text-center">
              <h5 className="fw-bold">📞 Call Support</h5>
              <p className="text-muted mb-1">Available 9am – 8pm</p>
              <p className="fw-semibold">+91 9442482810</p>
            </div>
          </div>

          <div className="col-md-4" data-aos="zoom-in" data-aos-delay="300">
            <div className="card shadow-sm p-4 h-100 text-center">
              <h5 className="fw-bold">💬 WhatsApp Chat</h5>
              <p className="text-muted mb-1">Instant Response</p>
              <a
                href="https://wa.me/919442482810"
                target="_blank"
                className="fw-semibold text-decoration-none text-danger"
              >
                Chat Now →
              </a>
            </div>
          </div>
        </div>
        <section className="py-5 text-center">
  <div className="container">
    <h2 className="fw-bold mb-3">Your Comfort, Our Priority</h2>
    <p className="text-muted mb-4" style={{ maxWidth: "780px", margin: "0 auto" }}>
      If your purchase doesn’t make you feel confident and comfortable,
      our hassle-free returns and support team are here for you.
    </p>
    <a href="/support" className="btn btn-danger fw-bold px-4 py-2">Need Help?</a>
  </div>
</section>


        {/* TROUBLESHOOTING TIPS */}
        <div className="p-4 bg-light rounded shadow-sm" data-aos="fade-up">
          <h4 className="fw-bold mb-2">Quick Troubleshooting</h4>
          <ul className="text-muted list-unstyled" style={{ lineHeight: "30px" }}>
            <li>Enable SMS + Email notifications for order updates</li>
            <li>Check your spam/junk folder for missing mails</li>
            <li>Make sure your WhatsApp number is active at checkout</li>
            <li>Ensure ZIP / PIN code is correct for delivery</li>
          </ul>
        </div>

        {/* CTA BUTTON */}
        <div className="text-center mt-5">
          <Link to="/contact" className="btn btn-danger px-4 py-2 fw-bold">
            Contact Support Now
          </Link>
        </div>
      </div>

      {/* WHATSAPP FLOATING BUTTON */}
      <a
        href="https://wa.me/919442482810"
        target="_blank"
        className="btn btn-success"
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          borderRadius: "50%",
          fontSize: "25px",
          padding: "12px 18px",
          zIndex: 1000,
        }}
      >
        💬
      </a>
      {/* 🎉 Success Toast */}
      <div
        className={`toast position-fixed bottom-0 end-0 m-4 ${showToast ? "show" : ""}`}
        style={{ zIndex: 2000 }}
      >
        <div className="toast-header bg-success text-white fw-bold">
          Message Sent!
        </div>
        <div className="toast-body">
          Thank you for contacting us — we’ll get back to you shortly.
        </div>
      </div>
   
    
     
  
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
  
  export default Sup;
  