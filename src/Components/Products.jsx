import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image4 from "../assets/images/p1.jpg";
import image5 from "../assets/images/p2.jpg";
import image6 from "../assets/images/p3.jpg";
import image7 from "../assets/images/p4.jpg";
import image8 from "../assets/images/p5.jpg";
import image9 from "../assets/images/p6.jpg";
import image10 from "../assets/images/p7.jpg";
import image11 from "../assets/images/p8.jpg";
import image12 from "../assets/images/cus1.jpg";
import image13 from "../assets/images/cus2.jpg";
import image14 from "../assets/images/cus3.jpg";
import image15 from "../assets/images/cus4.jpg";
import image16 from "../assets/images/c1.jpg";
import image17 from "../assets/images/c2.jpg";
import image18 from "../assets/images/c3.jpg";
import image19 from "../assets/images/c4.jpg";
import image20 from "../assets/images/c5.jpg";
import image21 from "../assets/images/c6.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor:'hsl(288, 78%, 61%)' }}
      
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
      <div class="container my-5 text-center">

<h2 class="fw-bold mb-4">Explore Handmade Craft Categories</h2>

<div class="row g-4 justify-content-center">

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src={image16} class="category-img" loading="eager"/>
<h6 class="mt-2">🖌️ Art Paintings</h6>
<small class="text-muted">Creative wall art</small>
</div>

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src={image17} class="category-img" loading="eager"/>
<h6 class="mt-2">🏺 Clay Creations</h6>
<small class="text-muted">Handmade clay items</small>
</div>

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src={image18} class="category-img" loading="eager"/>
<h6 class="mt-2">💍 Artisan Jewelry</h6>
<small class="text-muted">Unique handmade pieces</small>
</div>

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src={image19} class="category-img" loading="eager"/>
<h6 class="mt-2">🧵 Thread Crafts</h6>
<small class="text-muted">Macrame & weaving</small>
</div>

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src={image20} class="category-img" loading="eager"/>
<h6 class="mt-2">🕯️ Aroma Candles</h6>
<small class="text-muted">Hand-poured candles</small>
</div>

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src={image21} class="category-img" loading="eager"/>
<h6 class="mt-2">🪵 Rustic Wood Art</h6>
<small class="text-muted">Wood decor crafts</small>
</div>

</div>

</div>
     
<div className="container py-5">
  <h3 className="text-center fw-bold text-warning mb-4">
    🎨 Handmade Art & Craft Programs
  </h3>

  <div className="row justify-content-center g-4">

    {/* Craft 1 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image4} className="img-fluid rounded mb-2" alt="Hand Painting" />
        <h6 className="fw-bold">Hand Painting</h6>
        <p className="small text-muted">
          Create beautiful paintings using creative colors and brushes.
        </p>
      </div>
    </div>

    {/* Craft 2 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image5} className="img-fluid rounded mb-2" alt="Ceramics Art" />
        <h6 className="fw-bold">Ceramics Art</h6>
        <p className="small text-muted">
          Design handmade pottery and ceramic decorations.
        </p>
      </div>
    </div>

    {/* Craft 3 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image6} className="img-fluid rounded mb-2" alt="Handmade Jewelry" />
        <h6 className="fw-bold">Handmade Jewelry</h6>
        <p className="small text-muted">
          Craft stylish jewelry pieces using beads and creative designs.
        </p>
      </div>
    </div>

    {/* Craft 4 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image7} className="img-fluid rounded mb-2" alt="Macrame Craft" />
        <h6 className="fw-bold">Macrame Craft</h6>
        <p className="small text-muted">
          Make decorative wall hangings and plant holders with macrame.
        </p>
      </div>
    </div>

  </div>

  {/* Second Row */}
  <div className="row justify-content-center g-4 mt-2">

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image8} className="img-fluid rounded mb-2" alt="Paper Craft" />
        <h6 className="fw-bold">Paper Craft</h6>
        <p className="small text-muted">
          Create creative greeting cards and paper decorations.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image9} className="img-fluid rounded mb-2" alt="Textile Art" />
        <h6 className="fw-bold">Textile Art</h6>
        <p className="small text-muted">
          Explore embroidery, fabric painting, and textile crafts.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image10} className="img-fluid rounded mb-2" alt="Wood Craft" />
        <h6 className="fw-bold">Wood Craft</h6>
        <p className="small text-muted">
          Design wooden decorative items and handmade sculptures.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image11} className="img-fluid rounded mb-2" alt="Candle Making" />
        <h6 className="fw-bold">Candle Making</h6>
        <p className="small text-muted">
          Make scented and decorative handmade candles.
        </p>
      </div>
    </div>

  </div>
</div>
 <section class="py-5 bg-light">
  <div class="container">
    <h2 class="fw-bold text-center mb-5">Our Customers' Creations</h2>
    <div class="row g-4">
      <div class="col-md-3">
        <img src={image12} className="img-fluid rounded shadow-sm" alt="Customer Art"/>
      </div>
      <div class="col-md-3">
        <img src={image13} className="img-fluid rounded shadow-sm" alt="Customer Art"/>
      </div>
      <div class="col-md-3">
        <img src={image14} className="img-fluid rounded shadow-sm" alt="Customer Art"/>
      </div>
      <div class="col-md-3">
        <img src={image15} className="img-fluid rounded shadow-sm" alt="Customer Art"/>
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

export default product;