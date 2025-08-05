import React from 'react';

function Footer() {
  return (
    <>
      <section className="info_section">
        <div className="container">
          <div className="row">
            {/* Logo and brief description */}
            <div className="col-md-3 info_logo">
              <a className="navbar-brand" href="index.html">
                <span>Aviation</span>
              </a>
              <p>
                Aviation is your reliable partner for all visa-related guidance. From tourist to work visas, we help make your application process easier and stress-free.
              </p>
            </div>

            {/* Useful Links */}
            <div className="col-md-3 info_links">
              <h5>Useful Links</h5>
              <ul>
                <li><a href="#">Visa Categories</a></li>
                <li><a href="#">How to Apply</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Support & Contact</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="col-md-3 info_info">
              <h5>Contact Us</h5>
              <div className="info_contact">
                <a href="#"><i className="fa fa-map-marker"></i><span>Vadodara, Gujarat</span></a>
                <a href="#"><i className="fa fa-phone"></i><span>Call: +91 9426233075</span></a>
                <a href="#"><i className="fa fa-envelope"></i><span>support@Aviation.com</span></a>
              </div>
            </div>

            {/* Newsletter and Social Media */}
            <div className="col-md-3 info_form">
              <h5>Newsletter</h5>
              <form action="#"><input type="email" placeholder="Enter your email" /><button>Subscribe</button></form>
              <div className="social_box">
                <a href="#"><i className="fa fa-facebook"></i></a>
                <a href="#"><i className="fa fa-twitter"></i></a>
                <a href="#"><i className="fa fa-youtube"></i></a>
                <a href="#"><i className="fa fa-instagram"></i></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Bottom */}
      <footer className="footer_section">
        <div className="container">
          <p>&copy; 2025 Aviation. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
