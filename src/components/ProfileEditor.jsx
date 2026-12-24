import React from "react";

function ProfileEditor({ profile, onChange }) {
  const handleChange = (e) => {
    onChange({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <section className="panel profile-panel">
      <div className="panel-heading">
        <div>
          <h2>Profile</h2>
        </div>
        <div className="profile-avatar" aria-hidden="true">
          {profile.name.trim().charAt(0).toUpperCase() || "?"}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="profile-name">Full name</label>
        <input
          id="profile-name"
          name="name"
          type="text"
          value={profile.name}
          onChange={handleChange}
          placeholder="Enter your full name"
        />
      </div>
      <div className="form-group">
        <label htmlFor="profile-age">Age</label>
        <input
          id="profile-age"
          name="age"
          type="number"
          min="1"
          max="120"
          value={profile.age}
          onChange={handleChange}
          placeholder="Enter your age"
        />
      </div>

    </section>
  );
}

export default ProfileEditor;
