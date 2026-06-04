import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, logout } =
    useAuth();

  if (!user) {
    return (
      <div className="profile-page">
        <h2>
          Please login first.
        </h2>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      <div className="profile-card">
        <h3>{user.name}</h3>

        <p>{user.email}</p>

        <button
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;