import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { saveProfiles, STORAGE_KEY } from './services/profileStorage';

const profiles = [
  { id: 'one', name: 'Taylor Example', skills: ['React', 'Research'], summary: 'Led discovery workshops.' },
  { id: 'two', name: 'Riley Demo', skills: ['Python'], summary: 'Built React migration plans.' },
  { id: 'three', name: 'Casey Sample', skills: ['react'], summary: 'Accessible interfaces.' },
];

function openSaved() {
  saveProfiles(profiles);
  return render(<App />);
}

function expectNames(names) {
  const list = screen.queryByRole('list', { name: 'Consultant profiles' });
  if (names.length === 0) {
    expect(list).not.toBeInTheDocument();
  } else {
    expect(within(list).getAllByRole('heading', { level: 3 }).map((node) => node.textContent)).toEqual(names);
  }
}

test('displays first-use fictional samples', () => {
  render(<App />);
  expect(screen.getByText('Avery Example')).toBeVisible();
  expect(screen.getByText(/fictional profiles only/i)).toBeVisible();
});

test('searches names and summaries ignoring case, filters skills, and combines with AND', async () => {
  const user = userEvent.setup();
  openSaved();
  const search = screen.getByRole('searchbox', { name: /search profiles/i });
  const skill = screen.getByRole('combobox', { name: /filter by skill/i });
  await user.type(search, 'tAyLoR');
  expectNames(['Taylor Example']);
  await user.clear(search);
  await user.type(search, ' REACT ');
  expectNames(['Riley Demo']);
  await user.clear(search);
  await user.selectOptions(skill, 'react');
  expectNames(['Taylor Example', 'Casey Sample']);
  expect(within(skill).getAllByRole('option')).toHaveLength(4);
  await user.type(search, 'accessible');
  expectNames(['Casey Sample']);
  await user.clear(search);
  await user.type(search, 'migration');
  expectNames([]);
  expect(screen.getByText(/no profiles match/i)).toBeVisible();
  await user.selectOptions(skill, '');
  expectNames(['Riley Demo']);
  await user.clear(search);
  expectNames(profiles.map((profile) => profile.name));
});

test('saved empty data shows empty results, not samples', () => {
  saveProfiles([]);
  render(<App />);
  expect(screen.getByText(/no profiles match/i)).toBeVisible();
  expect(screen.queryByText('Avery Example')).not.toBeInTheDocument();
});

test('malformed saved data blocks editing without overwriting the original', () => {
  localStorage.setItem(STORAGE_KEY, '{broken');
  render(<App />);
  expect(screen.getByRole('alert')).toHaveTextContent(/could not be read/i);
  expect(screen.queryByRole('button', { name: /save/i })).not.toBeInTheDocument();
  expect(localStorage.getItem(STORAGE_KEY)).toBe('{broken');
});

test('denied reads and sample initialization failures show a blocking error', () => {
  jest.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new DOMException('Denied', 'SecurityError');
  });
  const first = render(<App />);
  expect(screen.getByRole('alert')).toHaveTextContent(/could not be read/i);
  first.unmount();
  jest.restoreAllMocks();
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('Full', 'QuotaExceededError');
  });
  render(<App />);
  expect(screen.getByRole('alert')).toHaveTextContent(/could not save/i);
  expect(screen.queryByText('Avery Example')).not.toBeInTheDocument();
});

test('requires a nonblank name and at least one real skill, with accessible focused errors', async () => {
  const user = userEvent.setup();
  openSaved();
  const name = screen.getByRole('textbox', { name: /^name/i });
  const skills = screen.getByRole('textbox', { name: /^skills/i });
  const before = localStorage.getItem(STORAGE_KEY);
  await user.type(name, '   ');
  await user.type(skills, ' , , ');
  await user.click(screen.getByRole('button', { name: 'Save profile' }));
  expect(name).toHaveAttribute('aria-invalid', 'true');
  expect(name).toHaveAccessibleDescription(/enter a name/i);
  expect(skills).toHaveAccessibleDescription(/enter at least one skill/i);
  expect(name).toHaveFocus();
  expect(localStorage.getItem(STORAGE_KEY)).toBe(before);
  await user.type(name, 'Taylor Fiction');
  await user.click(screen.getByRole('button', { name: 'Save profile' }));
  expect(skills).toHaveFocus();
});

test('adds a normalized profile without summary using the keyboard and persists across remount', async () => {
  const user = userEvent.setup();
  const view = openSaved();
  screen.getByRole('textbox', { name: /^name/i }).focus();
  await user.keyboard(' Taylor Fiction ');
  await user.tab();
  await user.keyboard(' React, react, Facilitation, , ');
  await user.tab();
  expect(screen.getByRole('textbox', { name: /experience summary/i })).toHaveFocus();
  await user.tab();
  await user.keyboard('{Enter}');
  expect(screen.getByText('Profile saved.')).toBeVisible();
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  expect(saved).toHaveLength(4);
  expect(saved[3]).toMatchObject({
    name: 'Taylor Fiction', skills: ['React', 'Facilitation'], summary: '',
  });
  expect(saved[3].id).toEqual(expect.any(String));
  view.unmount();
  render(<App />);
  expectNames([...profiles.map((profile) => profile.name), 'Taylor Fiction']);
  expect(screen.getByRole('textbox', { name: /^name/i })).toHaveValue('');
});

test('adds and displays normalized optional industries, with a fallback for no industries', async () => {
  const user = userEvent.setup();
  const view = openSaved();
  await user.type(screen.getByRole('textbox', { name: /^name/i }), 'Taylor Industry');
  await user.type(screen.getByRole('textbox', { name: /^skills/i }), 'Research');
  await user.type(screen.getByRole('textbox', { name: /^industries/i }), ' Healthcare, healthcare, Public Sector, , ');
  await user.click(screen.getByRole('button', { name: 'Save profile' }));

  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  expect(saved[3].industries).toEqual(['Healthcare', 'Public Sector']);
  expect(screen.getByRole('list', { name: 'Taylor Industry industries' })).toHaveTextContent('Healthcare');
  expect(screen.getByRole('list', { name: 'Taylor Industry industries' })).toHaveTextContent('Public Sector');

  view.unmount();
  render(<App />);
  const rileyCard = screen.getByRole('heading', { name: 'Riley Demo' }).closest('article');
  expect(within(rileyCard).getByText('No industries provided.')).toBeVisible();
});

test('failed add preserves draft and saved list without success; retry can save', async () => {
  const user = userEvent.setup();
  openSaved();
  const before = localStorage.getItem(STORAGE_KEY);
  const name = screen.getByRole('textbox', { name: /^name/i });
  await user.type(name, 'Taylor Fiction');
  await user.type(screen.getByRole('textbox', { name: /^skills/i }), 'React');
  const write = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('Full', 'QuotaExceededError');
  });
  await user.click(screen.getByRole('button', { name: 'Save profile' }));
  expect(screen.getByRole('alert')).toHaveTextContent(/could not save/i);
  expect(screen.queryByText('Profile saved.')).not.toBeInTheDocument();
  expect(name).toHaveValue('Taylor Fiction');
  expectNames(profiles.map((profile) => profile.name));
  expect(localStorage.getItem(STORAGE_KEY)).toBe(before);
  write.mockRestore();
  await user.click(screen.getByRole('button', { name: 'Save profile' }));
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(screen.getByText('Profile saved.')).toBeVisible();
  expectNames([...profiles.map((profile) => profile.name), 'Taylor Fiction']);
});

test('edits prefilled data without duplication and retains all changes across remount', async () => {
  const user = userEvent.setup();
  const view = openSaved();
  const edit = screen.getByRole('button', { name: 'Edit Taylor Example' });
  await user.click(edit);
  const name = screen.getByRole('textbox', { name: /^name/i });
  const skills = screen.getByRole('textbox', { name: /^skills/i });
  const summary = screen.getByRole('textbox', { name: /experience summary/i });
  expect(name).toHaveFocus();
  expect(name).toHaveValue('Taylor Example');
  expect(skills).toHaveValue('React, Research');
  expect(summary).toHaveValue('Led discovery workshops.');
  await user.clear(name);
  await user.type(name, 'Taylor Updated');
  await user.clear(skills);
  await user.type(skills, ' Facilitation, facilitation ');
  await user.clear(summary);
  await user.type(summary, ' New fictional experience. ');
  await user.click(screen.getByRole('button', { name: 'Save changes' }));
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  expect(saved).toEqual([
    { id: 'one', name: 'Taylor Updated', skills: ['Facilitation'], industries: [], summary: 'New fictional experience.' },
    ...profiles.slice(1),
  ]);
  expect(screen.getByRole('button', { name: 'Edit Taylor Updated' })).toHaveFocus();
  expect(screen.getByRole('button', { name: 'Save profile' })).toBeVisible();
  view.unmount();
  render(<App />);
  expectNames(['Taylor Updated', 'Riley Demo', 'Casey Sample']);
  expect(screen.getByText('New fictional experience.')).toBeVisible();
});

test('edits industries without changing profile identity or other fields', async () => {
  const user = userEvent.setup();
  openSaved();
  await user.click(screen.getByRole('button', { name: 'Edit Taylor Example' }));
  const industries = screen.getByRole('textbox', { name: /^industries/i });
  expect(industries).toHaveValue('');
  await user.type(industries, ' Healthcare, healthcare, Public Sector ');
  await user.click(screen.getByRole('button', { name: 'Save changes' }));

  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  expect(saved[0]).toEqual({
    id: 'one',
    name: 'Taylor Example',
    skills: ['React', 'Research'],
    industries: ['Healthcare', 'Public Sector'],
    summary: 'Led discovery workshops.',
  });
  expect(screen.getByRole('list', { name: 'Taylor Example industries' })).toHaveTextContent('Healthcare');
});

test('cancel discards unsaved industry edits and returns keyboard focus without writing', async () => {
  const user = userEvent.setup();
  openSaved();
  const before = localStorage.getItem(STORAGE_KEY);
  const edit = screen.getByRole('button', { name: 'Edit Taylor Example' });
  edit.focus();
  await user.keyboard('{Enter}');
  await user.type(screen.getByRole('textbox', { name: /^name/i }), ' changed');
  await user.type(screen.getByRole('textbox', { name: /^industries/i }), 'Healthcare');
  await user.click(screen.getByRole('button', { name: 'Cancel editing' }));
  expect(edit).toHaveFocus();
  expect(localStorage.getItem(STORAGE_KEY)).toBe(before);
  expect(screen.getByRole('textbox', { name: /^name/i })).toHaveValue('');
});

test('failed edits retain saved data/draft, remove earlier success, and can retry', async () => {
  const user = userEvent.setup();
  openSaved();
  await user.click(screen.getByRole('button', { name: 'Edit Taylor Example' }));
  await user.click(screen.getByRole('button', { name: 'Save changes' }));
  expect(screen.getByText('Profile saved.')).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Edit Taylor Example' }));
  const name = screen.getByRole('textbox', { name: /^name/i });
  await user.clear(name);
  await user.type(name, 'Taylor Unsaved');
  const before = localStorage.getItem(STORAGE_KEY);
  const write = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('Denied', 'SecurityError');
  });
  await user.click(screen.getByRole('button', { name: 'Save changes' }));
  expect(screen.getByRole('alert')).toHaveTextContent(/could not save/i);
  expect(screen.queryByText('Profile saved.')).not.toBeInTheDocument();
  expect(name).toHaveValue('Taylor Unsaved');
  expectNames(profiles.map((profile) => profile.name));
  expect(localStorage.getItem(STORAGE_KEY)).toBe(before);
  write.mockRestore();
  await user.click(screen.getByRole('button', { name: 'Save changes' }));
  expect(screen.getByText('Profile saved.')).toBeVisible();
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY))[0].name).toBe('Taylor Unsaved');
});

test('saving an edit that no longer matches retains filters and moves focus safely', async () => {
  const user = userEvent.setup();
  openSaved();
  const search = screen.getByRole('searchbox', { name: /search profiles/i });
  await user.type(search, 'taylor');
  await user.click(screen.getByRole('button', { name: 'Edit Taylor Example' }));
  const name = screen.getByRole('textbox', { name: /^name/i });
  await user.clear(name);
  await user.type(name, 'Alex Fiction');
  await user.click(screen.getByRole('button', { name: 'Save changes' }));
  expect(search).toHaveValue('taylor');
  expect(screen.getByText(/no profiles match/i)).toBeVisible();
  expect(screen.getByText('Profile saved.')).toBeVisible();
  expect(screen.getByRole('textbox', { name: /^name/i })).toHaveFocus();
});

test('prefills an existing profile even when its valid ID is new', async () => {
  const user = userEvent.setup();
  saveProfiles([{ ...profiles[0], id: 'new' }]);
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Edit Taylor Example' }));
  expect(screen.getByRole('textbox', { name: /^name/i })).toHaveValue('Taylor Example');
});
