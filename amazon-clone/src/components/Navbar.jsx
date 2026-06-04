import {
  Link
} from "react-router-dom";

import {
  useState
} from "react";

import {
  useAuth
} from "../context/AuthContext";

import {
  useCart
} from "../context/CartContext";

function Navbar() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const { user, logout } =
    useAuth();

  const { totalItems } =
    useCart();

  return (
    <header className="navbar">
      <div className="navbar-top">
        <Link
          to="/"
          className="logo"
        >
          ShopZone
        </Link>

        <button
          className="hamburger"
          onClick={() =>
            setMenuOpen(
              !menuOpen
            )
          }
        >
          ☰
        </button>

        <nav
          className={`nav-links ${
            menuOpen
              ? "active"
              : ""
          }`}
        >
          <Link to="/">
            Home
          </Link>

          <Link to="/wishlist">
            Wishlist
          </Link>

          <Link to="/cart">
            Cart ({totalItems})
          </Link>

          {user ? (
            <div className="profile-dropdown">
              <span>
                {user.name}
              </span>

              <div className="dropdown-content">
                <Link to="/profile">
                  Profile
                </Link>

                <button
                  onClick={
                    logout
                  }
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;