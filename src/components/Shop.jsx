import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import qualityImg from '../assets/images/h2.webp';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from "../assets/images/p1.avif";
import img2 from "../assets/images/p2.avif";
import img3 from "../assets/images/p3.avif";
import img4 from "../assets/images/p4.avif";
import img5 from "../assets/images/p5.avif";
import img6 from "../assets/images/p6.avif";
import img7 from "../assets/images/p7.avif";
import img8 from "../assets/images/p8.avif";
import img9 from "../assets/images/p9.avif";
import img10 from "../assets/images/p10.avif";
import img11 from "../assets/images/p11.avif";
import img12 from "../assets/images/p12.avif";
function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


 const products = [
    { id: 1, name: "Lace Night Pants", price: 29, img: img1 },
    { id: 2, name: "Night Pant set", price: 39, img: img2 },
    { id: 3, name: "Comfort Cotton Set", price: 22, img: img3 },
    { id: 4, name: "Push-up Lace ", price: 32, img: img4 },
    { id: 5, name: "Classic Nightwear", price: 35, img: img5 },
    { id: 6, name: "Premium  light color Night Set", price: 49, img: img6 },
    { id: 7, name: "Daily Comfort Panty Pack", price: 18, img: img7 },
    { id: 8, name: "Premium Night Set", price: 28, img: img8 },
    { id: 9, name: "Jim Dress", price: 48, img: img9 },
    { id: 10, name: "Mens pant Turfs", price: 52, img: img10 },
    { id: 11, name: "Mens Pant Lower", price: 26, img: img11 },
    { id: 12, name: "Mens Boxer", price: 45, img: img12 },
  ];
 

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
    <h2 className="fw-bold text-center mb-4">Crafted with Care & Love</h2>
    <div className="row g-4 align-items-center">
      <div className="col-lg-6">
        <img src={qualityImg} alt="Fabric Quality" className="img-fluid rounded shadow" />
      </div>
      <div className="col-lg-6">
        <p className="text-muted mb-3">
          Every Lacemuse piece is designed using premium fabrics — ultra-soft cotton,
          breathable mesh, and delicate lace — chosen for beauty and comfort.
        </p>
        <ul className="text-muted list-unstyled">
          <li>✔ Skin-friendly and breathable feel</li>
          <li>✔ Stretchable designs for real body curves</li>
          <li>✔ Allergy-free materials for daily wear</li>
          <li>✔ Long-lasting fit and premium durability</li>
        </ul>
      </div>
    </div>
  </div>
</section>
<section className="py-5 bg-light">
  <div className="container text-center">
    <h2 className="fw-bold mb-4">Why Shop From Lacemuse?</h2>
    <div className="row g-4">
      <div className="col-md-4">
        <h5 className="fw-semibold">Premium Quality Materials</h5>
        <p className="text-muted">Each product is crafted using breathable, skin-friendly and long-lasting fabrics.</p>
      </div>
      <div className="col-md-4">
        <h5 className="fw-semibold">Designed for Every Body Shape</h5>
        <p className="text-muted">Find perfect comfort and fit — because every body type deserves confidence.</p>
      </div>
      <div className="col-md-4">
        <h5 className="fw-semibold">Affordable Luxury</h5>
        <p className="text-muted">Premium intimate wear at prices that make comfort and beauty accessible.</p>
      </div>
    </div>
  </div>
</section>
<section className="py-5">
        <div className="container">
          <h2 className="fw-bold mb-4 text-center">Our Products</h2>
          <div className="row g-4">
            {products.map((item) => (
              <div className="col-md-4" key={item.id}>
                <div className="card h-100 shadow-sm">
                  <img src={item.img} className="img-fluid" alt="product" />
                  <div className="card-body text-center">
                    <h5 className="fw-bold">{item.name}</h5>
                    <p className="text-muted">₹{item.price * 85}</p>
                    <button className="btn btn-danger w-100">Buy Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
<section className="py-5">
  <div className="container text-center">
    <h2 className="fw-bold mb-4">Find Your Style Inspiration</h2>
    <p className="text-muted mb-4" style={{ maxWidth: "750px", margin: "0 auto" }}>
      Every woman deserves to feel stunning — find lingerie that matches your style,
      whether it’s bold, soft, playful or elegant.
    </p>
    <div className="row g-4">
      <div className="col-md-3"><span className="style-chip">Romantic Lace</span></div>
      <div className="col-md-3"><span className="style-chip">Daily Comfort</span></div>
      <div className="col-md-3"><span className="style-chip">Luxury Silhouette</span></div>
      <div className="col-md-3"><span className="style-chip">Sporty Support</span></div>
    </div>
  </div>
</section>

<style>
{`
 .style-chip {
    border: 2px solid #b11241;
    padding: 10px 20px;
    border-radius: 25px;
    display: inline-block;
    font-weight: 600;
    cursor: pointer;
  }
`}
</style>

    
    <section className="py-4 bg-light">
  <div className="container text-center">
    <div className="row g-4">
      <div className="col-md-3"><i className="bi bi-patch-check-fill text-danger fs-2"></i><p>100% Original Products</p></div>
      <div className="col-md-3"><i className="bi bi-shield-lock-fill text-danger fs-2"></i><p>Secure Payment Gateway</p></div>
      <div className="col-md-3"><i className="bi bi-truck text-danger fs-2"></i><p>Fast Delivery Nationwide</p></div>
      <div className="col-md-3"><i className="bi bi-arrow-clockwise text-danger fs-2"></i><p>Easy Returns & Exchanges</p></div>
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
  
  export default Shop;
  