import React, { useRef, useState } from 'react';

export default function ProfileForm({ profile, onSave, onCancel, nameInput }) {
  const [name, setName] = useState(profile?.name || '');
  const [skills, setSkills] = useState(profile?.skills.join(', ') || '');
  const [industries, setIndustries] = useState(profile?.industries?.join(', ') || '');
  const [summary, setSummary] = useState(profile?.summary || '');
  const [errors, setErrors] = useState({});
  const skillsInput = useRef(null);

  function submit(event) {
    event.preventDefault();
    const uniqueSkills = new Map();
    for (const value of skills.split(',')) {
      const label = value.trim();
      if (label && !uniqueSkills.has(label.toLowerCase())) {
        uniqueSkills.set(label.toLowerCase(), label);
      }
    }
    const uniqueIndustries = new Map();
    for (const value of industries.split(',')) {
      const label = value.trim();
      if (label && !uniqueIndustries.has(label.toLowerCase())) {
        uniqueIndustries.set(label.toLowerCase(), label);
      }
    }
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Enter a name.';
    if (!uniqueSkills.size) nextErrors.skills = 'Enter at least one skill.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      (nextErrors.name ? nameInput : skillsInput).current.focus();
      return;
    }
    if (onSave({
      name: name.trim(),
      skills: [...uniqueSkills.values()],
      industries: [...uniqueIndustries.values()],
      summary: summary.trim(),
    })) {
      setName('');
      setSkills('');
      setIndustries('');
      setSummary('');
    }
  }

  return (
    <section className="panel profile-form" aria-labelledby="form-heading">
      <h2 id="form-heading">{profile ? 'Edit fictional profile' : 'Add a fictional profile'}</h2>
      <p className="form-hint">Share capabilities, not real employee information.</p>
      <form onSubmit={submit} noValidate>
        <div className="field">
          <label htmlFor="profile-name">Name (required)</label>
          <input
            ref={nameInput} id="profile-name" required value={name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            onChange={(event) => setName(event.target.value)}
          />
          {errors.name && <span id="name-error" className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="profile-skills">Skills (required)</label>
          <input
            ref={skillsInput} id="profile-skills" required value={skills}
            aria-invalid={Boolean(errors.skills)}
            aria-describedby={`skills-hint${errors.skills ? ' skills-error' : ''}`}
            onChange={(event) => setSkills(event.target.value)}
          />
          <small id="skills-hint">Separate skills with commas, e.g. React, Research.</small>
          {errors.skills && <span id="skills-error" className="field-error">{errors.skills}</span>}
        </div>
        <div className="field">
          <label htmlFor="profile-summary">Experience summary (optional)</label>
          <textarea id="profile-summary" value={summary} onChange={(event) => setSummary(event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="profile-industries">Industries (optional)</label>
          <input
            id="profile-industries"
            value={industries}
            onChange={(event) => setIndustries(event.target.value)}
          />
          <small id="industries-hint">Separate industries with commas, e.g. Healthcare, Technology.</small>
        </div>
        <div className="form-actions">
          <button type="submit">{profile ? 'Save changes' : 'Save profile'}</button>
          {profile && <button className="secondary" type="button" onClick={onCancel}>Cancel editing</button>}
        </div>
      </form>
    </section>
  );
}
