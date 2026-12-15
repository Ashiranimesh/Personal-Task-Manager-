function Navbar() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <span className="logo">TaskManager</span>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Tasks</a></li>
          <li><a href="#">Login</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;