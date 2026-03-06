import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'hsl(288, 78%, 61%)' }}
      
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
 CRAFTORIA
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
                                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
                              </li>
                           <li className="nav-item mx-2">
                                <Link to="/Products" className="nav-link text-black d-flex align-items-center">Craft</Link>
                              </li>
                              <li className="nav-item mx-2">
                                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
                              </li>
                              <li className="nav-item mx-2">
                                <Link to="/Book" className="nav-link text-black d-flex align-items-center">Gallary</Link>
                              </li>
                              
                               <li className="nav-item mx-2">
                                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">get in Touch</Link>
                              </li>                
               
      
              <li className="nav-item mx-2 mb-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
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
<section className="py-5 mt-3 mb-3" style={{ backgroundColor: "#86e0ea" }}>
<div class="container">

<h2 class="text-center fw-bold mb-3">Contact Handmade Craft Studio</h2>
<p class="text-center text-muted mb-5">
Have questions about our handmade crafts or workshops? Get in touch with us.
</p>

<div class="row g-4">


<div class="col-md-4">

<div class="card shadow-sm border-0 p-4 h-100">

<h5 class="fw-bold mb-4">Get In Touch</h5>

<p class="text-muted">
We would love to hear from you. Reach out for custom handmade craft orders,
art workshops, or collaboration.
</p>

<div class="d-flex align-items-center mb-3">
<i class="bi bi-geo-alt-fill text-danger fs-4 me-3"></i>
<span>Craft Street, Creative City</span>
</div>

<div class="d-flex align-items-center mb-3">
<i class="bi bi-telephone-fill text-success fs-4 me-3"></i>
<span>+91 98765 43210</span>
</div>

<div class="d-flex align-items-center mb-3">
<i class="bi bi-envelope-fill text-primary fs-4 me-3"></i>
<span>craftstudio@email.com</span>
</div>

<div class="d-flex align-items-center">
<i class="bi bi-clock-fill text-warning fs-4 me-3"></i>
<span>Mon - Sat : 9AM - 6PM</span>
</div>

</div>
</div>


<div class="col-md-4">

<div class="card shadow-sm border-0 p-4 h-100">

<h5 class="fw-bold mb-4">Send Message</h5>

<form>

<div class="mb-3">
<input type="text" class="form-control" placeholder="Your Name"/>
</div>

<div class="mb-3">
<input type="email" class="form-control" placeholder="Email Address"/>
</div>

<div class="mb-3">
<input type="text" class="form-control" placeholder="Subject"/>
</div>

<div class="mb-3">
<textarea class="form-control" rows="4" placeholder="Your Message"></textarea>
</div>

<button class="btn btn-warning w-100">Send Message</button>

</form>

</div>
</div>


<div class="col-md-4">

<div class="card shadow-sm border-0 h-100">

<iframe 
src="https://www.google.com/maps?q=Bangalore&output=embed"
width="100%" 
height="100%" 
style={{border:"10"}}

loading="lazy">
</iframe>

</div>
</div>

</div>
</div>
</section>

<footer class="pt-5 pb-4 text-white" style={{ backgroundColor: "#021c19" }}>


<div class="container">

<div class="row g-4">


<div class="col-md-3">
<h4 class="fw-bold text-warning">🎨 Craftoria</h4>
<p class="small text-white">
Craftoria is a creative platform for handmade art lovers.
Explore unique crafts, creative tutorials, inspiring ideas,
and handcrafted products designed by talented artisans.
</p>

<div class="d-flex gap-3 fs-5 text-center">
<a href="#" class="text-primary"><i class="bi bi-facebook"></i></a>
<a href="#" class="text-danger"><i class="bi bi-instagram"></i></a>
<a href="#" class="text-info"><i class="bi bi-twitter"></i></a>
<a href="#" class="text-danger"><i class="bi bi-youtube"></i></a>
</div>
</div>

<div class="col-md-3">
<h5 class="fw-bold mb-3">Craft Categories</h5>
<ul class="list-unstyled small">
<li class="mb-2"><i class="bi bi-palette text-warning me-2"></i>Painting & Canvas Art</li>
<li class="mb-2"><i class="bi bi-gem text-danger me-2"></i>Handmade Jewelry</li>
<li class="mb-2"><i class="bi bi-flower1 text-success me-2"></i>Macrame Creations</li>
<li class="mb-2"><i class="bi bi-brush text-info me-2"></i>Paper Craft Designs</li>
<li><i class="bi bi-tree text-warning me-2"></i>Wooden Crafts</li>
</ul>
</div>


<div class="col-md-3">
<h5 class="fw-bold mb-3">Customer Support</h5>

<p class="small">
<i class="bi bi-truck text-info me-2"></i>
Free shipping on selected handmade products.
</p>

<p class="small">
<i class="bi bi-arrow-repeat text-success me-2"></i>
Easy return policy within 7 days.
</p>

<p class="small">
<i class="bi bi-shield-check text-primary me-2"></i>
Secure payment for safe online shopping.
</p>

<p class="small">
<i class="bi bi-chat-dots text-warning me-2"></i>
24/7 customer support for craft lovers.
</p>

</div>


<div class="col-md-3">
<h5 class="fw-bold mb-3">Subscribe</h5>

<p class="small text-white">
Get updates about new craft tutorials, workshops,
and exclusive handmade collections.
</p>

<div class="input-group mb-3">
<input type="email" class="form-control" placeholder="Your Email"/>
<button class="btn btn-warning">Subscribe</button>
</div>

<p class="small">
<i class="bi bi-geo-alt text-danger"></i> Bangalore, India
</p>

<p class="small">
<i class="bi bi-telephone text-success"></i> +91 98765 43210
</p>

</div>

</div>

<hr class="mt-4"/>

<div class="text-center small text-white">
© 2026 <span class="text-warning fw-bold">Craftoria</span> | Handmade Craft Art Website
</div>

</div>

</footer>
      </>
  );
}

export default Contact;