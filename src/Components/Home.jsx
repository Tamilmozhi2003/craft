import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";

import image1 from "../assets/images/img1.jpg";
import image2 from "../assets/images/img2.jpg";
import image3 from "../assets/images/img3.jpg";
import image32 from "../assets/images/a1.jpg";
import image33 from "../assets/images/a2.jpg";
function Home() {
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
      <div className="text-dark">
  <section
    className="text-center text-white d-flex align-items-center justify-content-center"
    style={{
      backgroundImage: `url(${image1})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      height: "90vh",
    }}
  >
    <div className="container py-5">
      <div className="row justify-content-center text-center">

       <div className="col-md-6">
  <h1 className="fw-bold text-primary">🎨 Handmade Art & Craft</h1>

  <p className="mb-4 text-black fw-bold">
    Discover unique handmade art and craft creations made with love, creativity, and traditional skills that add beauty and personal charm to your home and gifts.
  </p>


          <Link to="/products" className="btn btn-warning px-4 py-2 fw-bold">
            Explore 
          </Link>
        </div>

      </div>
    </div>
  </section>
</div>

<section class="container my-5">
<div class="row g-4">


<div class="col-md-6">
<div class="card border-0 shadow banner">
<img src={image2} class="card-img"/>
<div class="card-img-overlay d-flex flex-column justify-content-center">

</div>
</div>
</div>


<div class="col-md-6">
<div class="card border-0 shadow banner">
<img src={image3} class="card-img"/>
<div class="card-img-overlay d-flex flex-column justify-content-center text-end pe-4">

</div>
</div>
</div>

</div>
</section>
<section class="py-5" style={{ backgroundColor: "#dcc481" }}>
  <div class="container">
    <h2 class="fw-bold mb-4 text-center">Crafting Tips & Stories</h2>
    <div class="row g-4">
      <div class="col-md-4">
        <div class="card shadow-sm">
        
          <div class="card-body">
            <h5 class="card-title">5 Tips for Perfect Handmade Jewelry</h5>
            <p class="card-text">Learn essential tips for crafting beautiful handmade jewelry that lasts.</p>
            <a href="#" class="btn btn-primary btn-sm">Read More</a>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card shadow-sm">
         
          <div class="card-body">
            <h5 class="card-title">Eco-Friendly Craft Materials</h5>
            <p class="card-text">Discover sustainable materials to make your handmade creations more eco-friendly.</p>
            <a href="#" class="btn btn-primary btn-sm">Read More</a>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card shadow-sm">
         
          <div class="card-body">
            <h5 class="card-title">Decorate Your Home with Handmade Art</h5>
            <p class="card-text">Creative ways to use handmade items to beautify your living space.</p>
            <a href="#" class="btn btn-primary btn-sm">Read More</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="py-5">
  <div class="container">
    <h2 class="text-center fw-bold mb-5">Workshops & Events</h2>
    <div class="row g-4">
      <div class="col-md-6">
        <div class="card shadow-sm">
          <img src={image32} class="card-img-top" alt="Workshop"/>
          <div class="card-body">
            <h5 class="card-title">Pottery Workshop</h5>
            <p class="card-text">Learn the art of shaping clay and painting your own pots. Limited seats!</p>
            <p class="text-muted"><strong>Date:</strong> 12th March 2026</p>
            <button class="btn btn-warning">Register</button>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card shadow-sm">
          <img src={image33} class="card-img-top" alt="Workshop"/>
          <div class="card-body">
            <h5 class="card-title">Jewelry Making</h5>
            <p class="card-text">Hands-on session to design your own unique handmade jewelry.</p>
            <p class="text-muted"><strong>Date:</strong> 25th March 2026</p>
            <button class="btn btn-warning">Register</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="py-5">
  <div class="container">

    <h2 class="fw-bold text-center mb-3">DIY Craft Tutorials</h2>
    <p class="text-center text-muted mb-5">
      Learn creative handmade crafts with easy step-by-step tutorials.
      Perfect for beginners and craft lovers.
    </p>

    <div class="row g-4">

      <div class="col-md-4">
        <div class="card shadow-sm text-center p-4 border-0 h-100" style={{ backgroundColor: "#ea9e86" }}>
          <div class="fs-1 text-primary mb-3">
            <i class="bi bi-cup-hot"></i>
          </div>
          <h5 class="card-title">Hand-Painted Mug</h5>
          <p class="card-text text-muted">
            Step-by-step guide to create a personalized ceramic mug with creative painting designs.
          </p>
         
        </div>
      </div>

    
      <div class="col-md-4">
        <div class="card shadow-sm text-center p-4 border-0 h-100" style={{ backgroundColor: "#ea9e86" }}>
          <div class="fs-1 text-warning mb-3">
            <i class="bi bi-flower1"></i>
          </div>
          <h5 class="card-title">Macrame Wall Hanging</h5>
          <p class="card-text text-muted">
            Learn basic knotting techniques to create beautiful macrame wall décor.
          </p>
         
        </div>
      </div>

  
      <div class="col-md-4">
        <div class="card shadow-sm text-center p-4 border-0 h-100" style={{ backgroundColor: "#ea9e86" }}>
          <div class="fs-1 text-danger mb-3">
            <i class="bi bi-gem"></i>
          </div>
          <h5 class="card-title">Handmade Jewelry</h5>
          <p class="card-text text-muted">
            Create stylish jewelry pieces using beads, threads, and simple tools.
          </p>
          
        </div>
      </div>

     
      <div class="col-md-4">
        <div class="card shadow-sm text-center p-4 border-0 h-100" style={{ backgroundColor: "#ea9e86" }}>
          <div class="fs-1 text-success mb-3">
            <i class="bi bi-tree"></i>
          </div>
          <h5 class="card-title">Wood Craft Decor</h5>
          <p class="card-text text-muted">
            Learn how to create decorative wooden crafts for home decoration.
          </p>
         
        </div>
      </div>

   
      <div class="col-md-4">
        <div class="card shadow-sm text-center p-4 border-0 h-100" style={{ backgroundColor: "#ea9e86" }}>
          <div class="fs-1 text-info mb-3">
            <i class="bi bi-brush"></i>
          </div>
          <h5 class="card-title">Canvas Painting</h5>
          <p class="card-text text-muted">
            Easy painting tutorial to create colorful canvas artwork at home.
          </p>
         
        </div>
      </div>

      <div class="col-md-4">
        <div class="card shadow-sm text-center p-4 border-0 h-100" style={{ backgroundColor: "#ea9e86" }}>
          <div class="fs-1 text-secondary mb-3">
            <i class="bi bi-lightbulb"></i>
          </div>
          <h5 class="card-title">DIY Decorative Lamps</h5>
          <p class="card-text text-muted">
            Create unique handmade lamps using simple materials and creativity.
          </p>
          
        </div>
      </div>

    </div>

  </div>
</section>
<br></br>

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

export default Home;