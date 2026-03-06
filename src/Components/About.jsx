import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image22 from "../assets/images/about.jpg";
import image23 from "../assets/images/about1.jpg";
function About() {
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



<section
  className="d-flex align-items-center text-white"
  style={{
    backgroundImage:`url(${image23})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "80vh"
  }}
>

<div className="container text-center">

<h1 className="fw-bold">Discover Beautiful Handmade Creations</h1>

<p className="lead">
Explore a world of creativity with unique handmade art and craft.

</p>


</div>

</section>

   
<section class="py-5">
  <div class="container">
    <div class="row align-items-center g-4">

      <div class="col-md-6">
        <img src={image22} className="img-fluid rounded shadow" alt="Handmade Craft"/>
      </div>

      <div class="col-md-6">
        <h2 class="fw-bold mb-3">Our Creative Journey</h2>
        <p class="text-muted">
          Our handmade art and craft studio was created to celebrate creativity,
          tradition, and unique artistic expression. Every piece is carefully
          designed by skilled artisans who transform simple materials into
          beautiful works of art.
        </p>
        <p class="text-muted">
          We believe handmade products carry a story and a personal touch
          that makes them special. From home décor to personalized gifts,
          our mission is to bring creativity into everyday life.
        </p>


        <Link to="/Products" class="btn btn-warning mt-2">Explore Our Crafts</Link>
      </div>

    </div>
  </div>
</section>



<section class="py-5" style={{ backgroundColor: "#baea86" }}>
  <div class="container">
    <h2 class="text-center fw-bold mb-5">Why Choose Our Handmade Crafts</h2>

    <div class="row g-4 text-center">

      <div class="col-md-4">
        <div class="p-4 shadow-sm bg-white rounded">
          <h4 class="text-warning">🎨 Unique Designs</h4>
          <p class="text-muted">
            Every craft item is designed with creativity and uniqueness,
            making each piece one of a kind.
          </p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="p-4 shadow-sm bg-white rounded">
          <h4 class="text-warning">🌿 Eco-Friendly</h4>
          <p class="text-muted">
            We use sustainable and eco-friendly materials to create
            beautiful crafts that care for nature.
          </p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="p-4 shadow-sm bg-white rounded">
          <h4 class="text-warning">🤝 Skilled Artisans</h4>
          <p class="text-muted">
            Our talented artisans bring years of experience and passion
            to every handmade creation.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>



<section class="py-5">
  <div class="container">
    <h2 class="text-center fw-bold mb-5">Meet Our Artisans</h2>

    <div class="row g-4 text-center">

      <div class="col-md-4">
        <div class="card border-0 shadow-sm p-3">
          <img src="https://randomuser.me/api/portraits/women/44.jpg"
               class="rounded-circle mx-auto"
               width="120"/>
          <h5 class="mt-3 fw-bold">Ananya</h5>
          <p class="text-muted small">Hand Painting Artist</p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card border-0 shadow-sm p-3">
          <img src="https://randomuser.me/api/portraits/men/32.jpg"
               class="rounded-circle mx-auto"
               width="120"/>
          <h5 class="mt-3 fw-bold">Rahul</h5>
          <p class="text-muted small">Wood Craft Designer</p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="card border-0 shadow-sm p-3">
          <img src="https://randomuser.me/api/portraits/women/68.jpg"
               class="rounded-circle mx-auto"
               width="120"/>
          <h5 class="mt-3 fw-bold">Meera</h5>
          <p class="text-muted small">Jewelry Craft Expert</p>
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

export default About;