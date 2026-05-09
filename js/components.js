const Components = {
  Navbar: () => `
    <nav class="navbar">
      <div class="container">
        <a href="#/" class="logo" style="display: flex; align-items: center;">
          <img src="logo.jpg" alt="Study Zone Logo" style="height: 45px; width: 45px; border-radius: 50%; margin-right: 0.5rem; object-fit: cover; border: 2px solid var(--secondary); box-shadow: var(--shadow-sm);">
          <span>Study</span>Zone
        </a>
        <div class="nav-links" id="nav-links">
          <a href="#/" class="nav-link" data-path="/">Home</a>
          <a href="#/courses" class="nav-link" data-path="/courses">Courses</a>
          <a href="#/batches" class="nav-link" data-path="/batches">Batches</a>
          <a href="#/about" class="nav-link" data-path="/about">About</a>
          <a href="#/contact" class="nav-link" data-path="/contact">Contact</a>
        </div>
        <div style="display: flex; align-items: center; gap: 1rem;">
          <a href="#/admission" class="btn btn-primary" style="padding: 0.5rem 1.25rem; font-size: 0.875rem;">Apply Now</a>
          <button class="mobile-menu-btn" onclick="toggleMenu()">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </nav>
  `,

  Footer: () => `
    <footer class="footer">
      <div class="container">
        <div class="footer-col">
          <a href="#/" class="logo" style="color: white; margin-bottom: 1rem; display: inline-flex; align-items: center;">
            <img src="logo.jpg" alt="Study Zone Logo" style="height: 45px; width: 45px; border-radius: 50%; margin-right: 0.5rem; object-fit: cover; border: 2px solid white;">
            <span style="color: white;">Study</span>Zone
          </a>
          <p>Your pathway to global opportunities. We provide expert English Medium O & A Level Coaching to help you achieve your target grades with confidence.</p>
          <div class="social-links">
            <a href="https://www.facebook.com/SZOlevelcoaching/" target="_blank"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="#"><i class="fa-brands fa-instagram"></i></a>
            <a href="#"><i class="fa-brands fa-youtube"></i></a>
            <a href="https://wa.me/8801707768289" target="_blank"><i class="fa-brands fa-whatsapp"></i></a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul class="footer-links">
            <li><a href="#/courses">Our Courses</a></li>
            <li><a href="#/batches">Upcoming Batches</a></li>
            <li><a href="#/admission">Admission Form</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Support</h4>
          <ul class="footer-links">
            <li><a href="#/about">About Us</a></li>
            <li><a href="#/contact">Contact Us</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Contact Info</h4>
          <ul class="footer-links">
            <li><i class="fa-solid fa-location-dot" style="margin-right: 10px;"></i> House # 4, 5 Chandi Charan Bosh St, Dhaka 1203</li>
            <li><i class="fa-solid fa-phone" style="margin-right: 10px;"></i> +880 1707-768289</li>
            <li><i class="fa-solid fa-envelope" style="margin-right: 10px;"></i> studyzone.office@gmail.com</li>
            <li><a href="#/admin" style="color: var(--primary-light); margin-top: 1rem; display: block;">Admin Login</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container">
          <p>&copy; 2026 Study Zone Coaching Center. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `,

  WhatsApp: () => `
    <a href="https://wa.me/8801707768289" target="_blank" class="floating-whatsapp" aria-label="Chat on WhatsApp">
      <i class="fa-brands fa-whatsapp"></i>
    </a>
  `
};

window.toggleMenu = function() {
  const navLinks = document.getElementById('nav-links');
  navLinks.classList.toggle('active');
};
