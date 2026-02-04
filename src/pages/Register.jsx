import "../styles.css";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      {/* Top section */}
      <div>
        <h1>Create your PopX account</h1>

        <div className="form">
          <div>
            <label>
              Full Name<span className="required">*</span>
            </label>
            <input type="text" placeholder="Marry Doe" />
          </div>

          <div>
            <label>
              Phone number<span className="required">*</span>
            </label>
            <input type="text" placeholder="Marry Doe" />
          </div>

          <div>
            <label>
              Email address<span className="required">*</span>
            </label>
            <input type="email" placeholder="Marry Doe" />
          </div>

          <div>
            <label>
              Password<span className="required">*</span>
            </label>
            <input type="password" placeholder="Marry Doe" />
          </div>

          <div>
            <label>Company name</label>
            <input type="text" placeholder="Marry Doe" />
          </div>

          <div className="radio-group">
            <label>
              Are you an Agency?<span className="required">*</span>
            </label>

            <div className="radio-options">
              <label>
                <input type="radio" name="agency" defaultChecked />
                Yes
              </label>

              <label>
                <input type="radio" name="agency" />
                No
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="bottom-btn">
        <button
          className="primary-btn"
          onClick={() => navigate("/profile")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Register;
