import React from 'react';

export default function ProfileList({ profiles, onEdit }) {
  if (profiles.length === 0) {
    return <p className="empty">No profiles match. Try another search or skill.</p>;
  }

  return (
    <ul className="profiles" aria-label="Consultant profiles">
      {profiles.map((profile) => (
        <li key={profile.id} className="profile-card">
          <article>
            <h3>{profile.name}</h3>
            <p>{profile.summary || 'No experience summary provided.'}</p>
            <ul className="skills" aria-label={`${profile.name}'s skills`}>
              {profile.skills.map((skill, index) => <li key={`${skill}-${index}`}>{skill}</li>)}
            </ul>
            {profile.industries?.length ? (
              <ul className="industries" aria-label={`${profile.name} industries`}>
                {profile.industries.map((industry, index) => (
                  <li key={`${industry}-${index}`}>{industry}</li>
                ))}
              </ul>
            ) : (
              <p className="industries-fallback">No industries provided.</p>
            )}
            <button
              className="secondary edit-button"
              type="button"
              aria-label={`Edit ${profile.name}`}
              onClick={(event) => onEdit(profile, event.currentTarget)}
            >Edit profile</button>
          </article>
        </li>
      ))}
    </ul>
  );
}
