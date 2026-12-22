

function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="logo">
        MediCare<span>+</span>
      </a>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/doctors">Doctors</a>
        <a href="/departments">Departments</a>
        <a href="/appointments">Appointments</a>
        <a href="/#about">About</a>
      </div>

      <a href="/appointments" className="nav-button">
        Book Now
      </a>
    </nav>
  );
}

export default Navbar;


