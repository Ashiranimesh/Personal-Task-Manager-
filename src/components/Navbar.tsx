import { NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

function Navbar() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated());
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header>
      <nav aria-label="Main navigation">
        <NavLink to="/" className="logo">TaskManager</NavLink>
        <ul>
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/tasks">Tasks</NavLink></li>
          <li>
            {isAuthenticated ? (
              <button type="button" onClick={handleLogout}>Log out</button>
            ) : (
              <NavLink to="/login">Login</NavLink>
            )}
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;