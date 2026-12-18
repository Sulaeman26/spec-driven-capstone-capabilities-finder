import React, { useEffect, useRef, useState } from 'react';
import ProfileFilters from './components/ProfileFilters';
import ProfileList from './components/ProfileList';
import ProfileForm from './components/ProfileForm';
import { loadProfiles, saveProfiles } from './services/profileStorage';

export default function App() {
  const [initial] = useState(() => {
    try {
      return { profiles: loadProfiles(), error: '' };
    } catch (error) {
      return { profiles: [], error: error.message };
    }
  });
  const [profiles, setProfiles] = useState(initial.profiles);
  const [saveError, setSaveError] = useState('');
  const [message, setMessage] = useState('');
  const [editing, setEditing] = useState(null);
  const nameInput = useRef(null);
  const editButton = useRef(null);
  const restoreFocus = useRef(false);
  const [search, setSearch] = useState('');
  const [skill, setSkill] = useState('');

  useEffect(() => {
    if (editing) {
      nameInput.current.focus();
    } else if (restoreFocus.current) {
      const target = editButton.current?.isConnected ? editButton.current : nameInput.current;
      target.focus();
      restoreFocus.current = false;
    }
  }, [editing]);

  const skillLabels = new Map();
  for (const label of profiles.flatMap((profile) => profile.skills)) {
    if (!skillLabels.has(label.toLowerCase())) skillLabels.set(label.toLowerCase(), label);
  }
  const skills = [...skillLabels].sort((a, b) => a[1].localeCompare(b[1]));
  const query = search.trim().toLowerCase();
  const visible = profiles.filter((profile) =>
    (!query || profile.name.toLowerCase().includes(query) ||
      (profile.summary || '').toLowerCase().includes(query)) &&
    (!skill || profile.skills.some((label) => label.toLowerCase() === skill)),
  );

  function saveProfile(draft) {
    setMessage('');
    setSaveError('');
    try {
      const next = editing
        ? profiles.map((profile) => profile.id === editing.id ? { ...draft, id: profile.id } : profile)
        : [...profiles, { ...draft, id: crypto.randomUUID() }];
      saveProfiles(next);
      setProfiles(next);
      setMessage('Profile saved.');
      if (editing) {
        restoreFocus.current = true;
        setEditing(null);
      }
      return true;
    } catch (error) {
      setSaveError(error.message);
      return false;
    }
  }

  function startEditing(profile, button) {
    editButton.current = button;
    setMessage('');
    setSaveError('');
    setEditing(profile);
  }

  function cancelEditing() {
    setSaveError('');
    setMessage('');
    restoreFocus.current = true;
    setEditing(null);
  }

  return (
    <>
      <header className="hero">
        <div className="container">
          <p className="eyebrow">A local capability directory</p>
          <h1>Consulting Capability Finder</h1>
          <p>Find the skills. Explore the experience.</p>
          <p className="prototype-note">Fictional profiles only. A prototype, not a staffing system.</p>
        </div>
      </header>
      <main className="container">
        {initial.error ? (
          <section className="panel" aria-labelledby="storage-error-heading">
            <h2 id="storage-error-heading">Profiles could not be loaded</h2>
            <p role="alert">{initial.error}</p>
            <p>Resolve the browser storage problem and reload. Saved data will not be automatically reset.</p>
          </section>
        ) : (
          <>
            <div className="feedback">
              <p role="status">{message}</p>
              {saveError && <p role="alert">{saveError}</p>}
            </div>
            <div className="workspace">
              <section className="directory panel" aria-labelledby="directory-heading">
                <h2 id="directory-heading">Explore capabilities</h2>
                <ProfileFilters
                  search={search} skill={skill} skills={skills}
                  onSearch={setSearch} onSkill={setSkill}
                />
                <p role="status">{visible.length} {visible.length === 1 ? 'profile' : 'profiles'} found</p>
                <ProfileList profiles={visible} onEdit={startEditing} />
              </section>
              <ProfileForm
                key={editing ? `edit-${editing.id}` : 'new'}
                profile={editing}
                onSave={saveProfile}
                onCancel={cancelEditing}
                nameInput={nameInput}
              />
            </div>
          </>
        )}
      </main>
      <footer className="container">Saved on this browser only. Please do not enter real employee data.</footer>
    </>
  );
}
