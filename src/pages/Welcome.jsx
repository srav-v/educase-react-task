import { useNavigate } from "react-router-dom";
import "../styles.css";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      {/* Top content */}
      <div>
        <h1>Welcome to PopX</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      {/* Bottom buttons */}
      <div className="bottom-btn">
        <button
          className="primary-btn"
          onClick={() => navigate("/register")}
        >
          Create Account
        </button>

        <button
          className="secondary-btn"
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Welcome;
