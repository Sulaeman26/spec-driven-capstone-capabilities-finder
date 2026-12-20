import React from 'react';

export default function ProfileFilters({ search, skill, skills, onSearch, onSkill }) {
  return (
    <div className="filters">
      <div className="field">
        <label htmlFor="profile-search">Search profiles</label>
        <input
          id="profile-search"
          type="search"
          placeholder="Name or experience"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="skill-filter">Filter by skill</label>
        <select id="skill-filter" value={skill} onChange={(event) => onSkill(event.target.value)}>
          <option value="">All skills</option>
          {skills.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>
    </div>
  );
}
