import "../styles.css";

function Profile() {
  return (
    <div className="mobile-container">
      {/* Header */}
      <h1>Account Settings</h1>

      {/* Profile section */}
      <div className="profile-section">
        <div className="avatar"></div>

        <div className="profile-info">
          <div className="profile-name">Marry Doe</div>
          <div className="profile-email">marry.doe@gmail.com</div>
        </div>
      </div>

      <div className="divider"></div>

      {/* Description */}
      <p className="profile-desc">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam
        nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
      </p>
    </div>
  );
}

export default Profile;
