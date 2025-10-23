class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: #1a202c;
          color: white;
          padding: 4rem 2rem;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        .footer-logo {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #38b2ac, #6b46c1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .footer-links h3 {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: #a0aec0;
        }
        .footer-links ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-links li {
          margin-bottom: 0.5rem;
        }
        .footer-links a {
          color: #e2e8f0;
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-links a:hover {
          color: #38b2ac;
        }
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        .social-links a {
          color: #a0aec0;
          transition: color 0.2s;
        }
        .social-links a:hover {
          color: #38b2ac;
        }
        .copyright {
          border-top: 1px solid #2d3748;
          padding-top: 2rem;
          text-align: center;
          color: #a0aec0;
          font-size: 0.875rem;
        }
        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
          }
        }
      </style>
      <footer>
        <div class="container">
          <div class="footer-content">
            <div class="footer-about">
              <div class="footer-logo">AdXpress</div>
              <p class="text-gray-400 mb-4">AI-powered ad design platform that helps you create stunning, high-converting ads in seconds.</p>
              <div class="social-links">
                <a href="#"><i data-feather="twitter"></i></a>
                <a href="#"><i data-feather="facebook"></i></a>
                <a href="#"><i data-feather="instagram"></i></a>
                <a href="#"><i data-feather="linkedin"></i></a>
              </div>
            </div>
            
            <div class="footer-links">
              <h3>Product</h3>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#">Pricing</a></li>
                <li><a href="#">API</a></li>
                <li><a href="#">Templates</a></li>
              </ul>
            </div>
            
            <div class="footer-links">
              <h3>Resources</h3>
              <ul>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Tutorials</a></li>
                <li><a href="#">Case Studies</a></li>
              </ul>
            </div>
            
            <div class="footer-links">
              <h3>Company</h3>
              <ul>
                <li><a href="#">About</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Partners</a></li>
              </ul>
            </div>
          </div>
          <div class="copyright">
            © 2025 AdXpress. All rights reserved.
          </div>
        </div>
      </footer>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);
