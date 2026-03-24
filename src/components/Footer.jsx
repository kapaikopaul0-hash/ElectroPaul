import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-4">
      <div className="container">
        <div className="row">

          {/* About / Brand */}
          <div className="col-md-3 mb-4">
            <h2><i>MyElectroshop</i></h2>
            <p><i>Welcome to <strong>MyElectronicStore</strong>!We offer the latest consumer,communication and power electronics at affordable prices.Customer satisfaction is our top priority</i></p>
          </div>

          {/* Quick Links */}
          <div className="col-md-3 mb-4">
            <h5><i>Quick Links</i></h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Home</a></li>
              <li><a href="/products" className="text-white text-decoration-none">Products</a></li>
              <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
              <li><a href="/about" className="text-white text-decoration-none">About Us</a></li>
            </ul>
          </div>

          {/* Contact + Social Media */}
          <div className="col-md-3 mb-4">
            <h5><i>Contact us</i></h5>
            <p>Email: <a href="">info@myelectronicstore.com</a></p>
            <p><a href="tel:+254700123456">Phone: +254 700 123 456</a></p>
            <p>Address:123 Tech street,Nairobi, Kenya</p>
          </div>

          <div className='col-md-3 mb-4'>

            <h5><i>Follow Us</i></h5>
            <a href="https://facebook.com" className="text-white me-2">Facebook</a><br/>
            <a href="https://twitter.com" className="text-white me-2">Twitter</a><br/>
            <a href="https://instagram.com" className="text-white">Instagram</a><br/>
          </div>

        </div>

        <div className="text-center py-3 border-top border-secondary">
          &copy;<i> 2026 MyElectronicstore.Developed by paulz. All rights reserved.</i>
        </div>
      </div>
    </footer>
  );
}

export default Footer;