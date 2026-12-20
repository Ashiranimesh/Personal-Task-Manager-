import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <header>
      <nav aria-label="Main navigation">
        <NavLink to="/" className="logo">TaskManager</NavLink>
        <ul>
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/tasks">Tasks</NavLink></li>
          <li><NavLink to="/login">Login</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;