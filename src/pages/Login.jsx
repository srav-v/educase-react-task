import "../styles.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      {/* Top content */}
      <div>
        <h1>Sign in to your PopX account</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <div className="form">
          <div>
            <label>Email Address</label>
            <input type="email" placeholder="Enter email address" />
          </div>

          <div>
            <label>Password</label>
            <input type="password" placeholder="Enter password" />
          </div>
        </div>
      </div>

      {/* Bottom button */}
      <div className="bottom-btn">
        <button
          className="primary-btn"
          onClick={() => navigate("/profile")}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
