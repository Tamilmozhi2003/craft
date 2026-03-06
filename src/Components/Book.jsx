import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image24 from "../assets/images/img4.jpg";
import image25 from "../assets/images/img5.jpg";
import image26 from "../assets/images/img6.jpg";
import image27 from "../assets/images/img7.jpg";
import image28 from "../assets/images/img8.jpg";
import image29 from "../assets/images/img9.jpg";
import image30 from "../assets/images/img10.jpg";
import image31 from "../assets/images/img11.jpg";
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
      <section className="py-5 bg-light">
  <div className="container">

    <h2 className="fw-bold text-center mb-5">GALLERY CRAFT</h2>

    <div className="row g-4">

      <div className="col-6 col-md-3">
        <img src={image24} className="img-fluid rounded shadow-sm" alt="Art"/>
      </div>

      <div className="col-6 col-md-3">
        <img src={image25} className="img-fluid rounded shadow-sm" alt="Art"/>
      </div>

      <div className="col-6 col-md-3">
        <img src={image26} className="img-fluid rounded shadow-sm" alt="Art"/>
      </div>

      <div className="col-6 col-md-3">
        <img src={image27} className="img-fluid rounded shadow-sm" alt="Art"/>
      </div>

      <div className="col-6 col-md-3">
        <img src={image28} className="img-fluid rounded shadow-sm" alt="Art"/>
      </div>

      <div className="col-6 col-md-3">
        <img src={image29} className="img-fluid rounded shadow-sm" alt="Art"/>
      </div>

      <div className="col-6 col-md-3">
        <img src={image30} className="img-fluid rounded shadow-sm" alt="Art"/>
      </div>

      <div className="col-6 col-md-3">
        <img src={image31} className="img-fluid rounded shadow-sm" alt="Art"/>
      </div>

    </div>

  </div>
</section>

<section class="py-5 text-danger mt-3 mb-3" style={{ backgroundColor: "#efbb87" }}>
  <div class="container">

    <h2 class="fw-bold mb-3">
      Discover the Beauty of Handmade Crafts
    </h2>

    <p className="lead text-black">
      Explore a creative world of handmade crafts including pottery, 
      hand-painted art, macrame décor, jewelry making, and DIY craft ideas. 
      Each piece is crafted with passion, creativity, and traditional artistry 
      to bring uniqueness and beauty to your home.
    </p>

  </div>
</section>



<section class="py-5 bg-dark text-light mt-2 mb-2">
  <div class="container">

    <h2 class="text-center fw-bold mb-3">Limited Edition Crafts</h2>
    <p class="text-center text-white mb-5">
      Explore our exclusive collection of handmade crafts created by talented artisans.
      Each piece is unique, carefully crafted, and available only in limited quantities.
    </p>

    <div class="row g-4">

      <div class="col-md-4">
        <div class="card bg-secondary text-light shadow-sm text-center p-4 border-0">
          
          <div class="fs-1 mb-3 text-warning">
            <i class="bi bi-gem"></i>
          </div>

          <h5 class="fw-bold">Golden Handcrafted Bowl</h5>
          <p class="small text-light">
            A beautifully designed decorative bowl crafted with traditional
            techniques and finished with golden artistic details.
          </p>

          <ul class="list-unstyled small text-light">
            <li>✔ Limited to 10 pieces</li>
            <li>✔ Handmade by expert artisans</li>
            <li>✔ Perfect for home décor</li>
          </ul>

          <button class="btn btn-warning mt-2">Shop Now</button>
        </div>
      </div>

   
      <div class="col-md-4">
        <div class="card bg-secondary text-light shadow-sm text-center p-4 border-0">
          
          <div class="fs-1 mb-3 text-info">
            <i class="bi bi-palette"></i>
          </div>

          <h5 class="fw-bold">Exclusive Painted Canvas</h5>
          <p class="small text-light">
            A one-of-a-kind painting created with vibrant colors and
            artistic creativity that adds elegance to any space.
          </p>

          <ul class="list-unstyled small text-light">
            <li>✔ Artist signed artwork</li>
            <li>✔ Unique design</li>
            <li>✔ Premium quality canvas</li>
          </ul>

          <button class="btn btn-warning mt-2">Shop Now</button>
        </div>
      </div>

    
      <div class="col-md-4">
        <div class="card bg-secondary text-light shadow-sm text-center p-4 border-0">
          
          <div class="fs-1 mb-3 text-success">
            <i class="bi bi-basket"></i>
          </div>

          <h5 class="fw-bold">Handwoven Basket Set</h5>
          <p class="small text-light">
            A premium basket set woven using eco-friendly natural fibers,
            perfect for storage, decoration, and gifting.
          </p>

          <ul class="list-unstyled small text-light">
            <li>✔ Eco-friendly materials</li>
            <li>✔ Traditional weaving style</li>
            <li>✔ Limited handmade collection</li>
          </ul>

          <button class="btn btn-warning mt-2">Shop Now</button>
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

export default Home;