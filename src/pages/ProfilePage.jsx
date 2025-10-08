import { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import { FaUser, FaLock, FaArrowLeft } from 'react-icons/fa';
import AuthContext from '../context/AuthContext';
import '../styles/ProfilePage.css';

/**
 * @description This component displays the logged-in user's profile information
 * such as username and password_hash (masked). It uses the AuthContext to fetch
 * authenticated user data and ensures a secure, modern design consistent with
 * the LoginPage.
 */
const ProfilePage = () => {
  // Local state for profile data
  const [profile, setProfile] = useState({ username: '', password_hash: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Access user and logout function from AuthContext
  const { user, logoutAuth } = useContext(AuthContext);

  // Navigation hook
  const navigate = useNavigate();

  /**
   * @description Fetches the user's profile data when component mounts.
   * You can modify this to call your real backend API.
   */
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        // Example API call (update this URL to match your backend)
        const response = await fetch("http://localhost:3000/api/profile");
        if (!response.ok) throw new Error("Failed to fetch profile");
        const data = await response.json();
        setProfile(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load profile data.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Handle logout and redirect to login page
  const handleLogout = () => {
    logoutAuth();
    navigate("/login");
  };

  return (
    <div className="profile-page-container d-flex flex-column justify-content-center align-items-center vh-100 position-relative text-white overflow-hidden">
      {/* Background Animation or Gradient */}
      <div className="animated-background"></div>

      {/* Profile Card */}
      <div className="profile-panel p-5 rounded-4 shadow-lg animate__fadeInUp">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-1 text-primary">Your Profile</h2>
          <p className="text-muted">View and manage your account details</p>
        </div>

        {/* Loading or Error States */}
        {loading && (
          <div className="alert alert-info text-center">Loading profile...</div>
        )}
        {error && (
          <div className="alert alert-danger text-center">{error}</div>
        )}

        {!loading && !error && (
          <>
            <div className="profile-info mb-4">
              <div className="input-group input-group-lg mb-3">
                <span className="input-group-text"><FaUser /></span>
                <input
                  type="text"
                  className="form-control"
                  value={profile.username}
                  readOnly
                />
              </div>
              <div className="input-group input-group-lg mb-4">
                <span className="input-group-text"><FaLock /></span>
                <input
                  type="password"
                  className="form-control"
                  value={profile.password_hash}
                  readOnly
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="d-flex justify-content-between">
              <button
                className="btn btn-outline-secondary rounded-pill"
                onClick={() => navigate(-1)}
              >
                <FaArrowLeft className="me-2" />
                Back
              </button>
              <button
                className="btn btn-danger rounded-pill"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
