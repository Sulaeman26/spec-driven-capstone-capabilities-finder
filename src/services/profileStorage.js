import { sampleProfiles } from '../data/sampleProfiles';

export const STORAGE_KEY = 'consulting-capability-finder.profiles.v1';

function validateProfiles(profiles) {
  const nonblank = (value) => typeof value === 'string' && value.trim().length > 0;
  const valid = Array.isArray(profiles) && profiles.every((profile) =>
    profile !== null &&
    typeof profile === 'object' &&
    nonblank(profile.id) &&
    nonblank(profile.name) &&
    Array.isArray(profile.skills) &&
    profile.skills.length > 0 &&
    profile.skills.every(nonblank) &&
    (profile.summary === undefined || typeof profile.summary === 'string') &&
    (profile.industries === undefined ||
      (Array.isArray(profile.industries) &&
        profile.industries.every(nonblank))),
  );

  if (!valid || new Set(profiles.map((profile) => profile.id)).size !== profiles.length) {
    throw new Error('Saved profiles are invalid. Existing data has not been replaced.');
  }
}

export function saveProfiles(profiles) {
  validateProfiles(profiles);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
  } catch (cause) {
    throw new Error(
      'Could not save profiles. Check browser storage permissions and available space, then try again.',
      { cause },
    );
  }
}

export function loadProfiles() {
  let raw;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch (cause) {
    throw new Error('Saved profiles could not be read. Check browser storage permissions and reload.', { cause });
  }

  if (raw === null) {
    const profiles = sampleProfiles.map((profile) => ({ ...profile, skills: [...profile.skills] }));
    saveProfiles(profiles);
    return profiles;
  }

  let profiles;
  try {
    profiles = JSON.parse(raw);
  } catch (cause) {
    throw new Error('Saved profiles could not be read. Existing data has not been replaced.', { cause });
  }
  validateProfiles(profiles);
  return profiles;
}
