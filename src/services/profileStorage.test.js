import { loadProfiles, saveProfiles, STORAGE_KEY } from './profileStorage';

const profile = {
  id: 'fictional-1',
  name: 'Taylor Example',
  skills: ['React'],
  summary: 'Fictional workshop experience.',
};

test('initializes samples once, then preserves existing saved profiles', () => {
  const samples = loadProfiles();
  expect(samples.length).toBeGreaterThan(1);
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual(samples);
  saveProfiles([profile]);
  const write = jest.spyOn(Storage.prototype, 'setItem');
  expect(loadProfiles()).toEqual([profile]);
  expect(write).not.toHaveBeenCalled();
});

test('preserves a saved empty array without reseeding', () => {
  localStorage.setItem(STORAGE_KEY, '[]');
  expect(loadProfiles()).toEqual([]);
});

test('accepts profiles without an optional summary', () => {
  const { summary, ...withoutSummary } = profile;
  saveProfiles([withoutSummary]);
  expect(loadProfiles()).toEqual([withoutSummary]);
});

test('accepts legacy profiles without industries and does not rewrite them on load', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([profile]));
  const write = jest.spyOn(Storage.prototype, 'setItem');
  expect(loadProfiles()).toEqual([profile]);
  expect(write).not.toHaveBeenCalled();
  expect(localStorage.getItem(STORAGE_KEY)).toBe(JSON.stringify([profile]));
});

test('accepts optional normalized industry arrays', () => {
  const withIndustries = { ...profile, industries: ['Healthcare', 'Public Sector'] };
  saveProfiles([withIndustries]);
  expect(loadProfiles()).toEqual([withIndustries]);
});

test.each([
  '{broken',
  'null',
  '{}',
  JSON.stringify([{ ...profile, id: ' ' }]),
  JSON.stringify([{ ...profile, name: '  ' }]),
  JSON.stringify([{ ...profile, skills: [] }]),
  JSON.stringify([{ ...profile, skills: [' '] }]),
  JSON.stringify([{ ...profile, skills: 'React' }]),
  JSON.stringify([{ ...profile, summary: 7 }]),
  JSON.stringify([{ ...profile, industries: 'Healthcare' }]),
  JSON.stringify([{ ...profile, industries: [' '] }]),
  JSON.stringify([{ ...profile, industries: [7] }]),
  JSON.stringify([profile, profile]),
  '[null]',
])('rejects malformed saved data without overwriting: %s', (raw) => {
  localStorage.setItem(STORAGE_KEY, raw);
  const write = jest.spyOn(Storage.prototype, 'setItem');
  expect(() => loadProfiles()).toThrow(/saved profiles.*(read|invalid)/i);
  expect(localStorage.getItem(STORAGE_KEY)).toBe(raw);
  expect(write).not.toHaveBeenCalled();
});

test('surfaces denied reads and does not attempt initialization', () => {
  jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new DOMException('Denied', 'SecurityError');
  });
  const write = jest.spyOn(Storage.prototype, 'setItem');
  expect(() => loadProfiles()).toThrow(/read/i);
  expect(write).not.toHaveBeenCalled();
});

test('surfaces failed initialization and failed saves', () => {
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('Full', 'QuotaExceededError');
  });
  expect(() => loadProfiles()).toThrow(/save/i);
  expect(() => saveProfiles([profile])).toThrow(/save/i);
});

test('rejects invalid writes without replacing existing data', () => {
  saveProfiles([profile]);
  expect(() => saveProfiles([{ ...profile, name: '' }])).toThrow(/invalid/i);
  expect(loadProfiles()).toEqual([profile]);
});
