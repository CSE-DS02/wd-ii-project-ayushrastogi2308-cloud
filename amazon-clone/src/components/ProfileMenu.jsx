import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProfileMenu() {
  const { user, logout } =
    useAuth();

  return (
    <div className="profile-menu">
      <p>
        {user
          ? user.email
          : "Guest"}
      </p>

      <Link to="/profile">
        Profile
      </Link>

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default ProfileMenu;