class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .logo {
          background: linear-gradient(135deg, #38b2ac, #6b46c1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 700;
          font-size: 1.5rem;
          font-family: 'Poppins', sans-serif;
        }
        ul { 
          display: flex; 
          gap: 2rem; 
          list-style: none; 
          margin: 0; 
          padding: 0; 
          align-items: center;
        }
        a { 
          color: #4a5568; 
          text-decoration: none; 
          font-weight: 500;
          transition: all 0.2s ease;
          position: relative;
        }
        a:hover { 
          color: #2d3748;
        }
        a::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(135deg, #38b2ac, #6b46c1);
          transition: width 0.3s ease;
        }
        a:hover::after {
          width: 100%;
        }
        .cta {
          background: linear-gradient(135deg, #38b2ac, #6b46c1);
          color: white;
          padding: 0.5rem 1.5rem;
          border-radius: 9999px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 6px -1px rgba(56, 178, 172, 0.3);
        }
        .cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 15px -3px rgba(56, 178, 172, 0.4);
        }
        .cta::after {
          display: none;
        }
        @media (max-width: 768px) {
          nav {
            flex-direction: column;
            padding: 1rem;
          }
          ul {
            margin-top: 1rem;
            gap: 1rem;
          }
        }
      </style>
      <nav>
        <a href="/" class="logo">AdXpress</a>
        <ul>
          <li><a href="#features">Features</a></li>
          <li><a href="#demo">How It Works</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="/editor/" class="cta">Get Started</a></li>
        </ul>
      </nav>
    `;
  }
}
customElements.define('custom-navbar', CustomNavbar);
