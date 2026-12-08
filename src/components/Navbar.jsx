import './Navbar.css';
import logo from '../assets/images/logo.png';

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo Section */}
      <div className="navbar-logo">
        <img 
          src={logo} 
          alt="Top Interiors India" 
          className="logo-img"
        />
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li><a href="/" className="active">Home</a></li>
        <li><a href="/vendors">Vendors</a></li>
        <li><a href="/architects">Architects/Designers</a></li>
        <li><a href="/inquiries">Open Inquiries</a></li>
      </ul>

      {/* Right Side: Search, Signup, Login */}
      <div className="nav-actions">
        <div className="nav-search">
          <i className="fa fa-search"></i> {/* Assuming FontAwesome, or use SVG */}
          <input type="text" placeholder="Search Listings" />
        </div>
        <a href="/sign-up" className="auth-link">Sign Up</a>
        <span className="divider">|</span>
        <a href="/login" className="auth-link">Login</a>
      </div>
    </nav>
  );
};

export default Navbar;

