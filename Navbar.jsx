import { Link, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Navbar() {
  const { user, cart, logout } = useAuth();
  const navigate = useNavigate();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-mark">L</span>
        <div>
          <strong>Leaf & Lantern</strong>
          <p>Online Book Store</p>
        </div>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/books">Books</NavLink>
        {user && <NavLink to="/orders">Orders</NavLink>}
        {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
      </nav>

      <div className="nav-actions">
        <Link
          className="cart-pill"
          to={user ? "/orders" : "/login"}
          state={
            user
              ? undefined
              : {
                  from: "/orders",
                  message: "Please login first to open your cart."
                }
          }
        >
          Cart {cartCount}
        </Link>
        {user ? (
          <>
            <span className="user-pill">{user.name}</span>
            <button className="ghost-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="ghost-btn" to="/login">
              Login
            </Link>
            <Link className="primary-btn" to="/register">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
