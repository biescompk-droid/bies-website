'use client';

import { useMemo, useState } from 'react';
import { PU_PROGRAMS, BIES_OFFERED } from '../lib/puPrograms';

const LEVELS = [
  { key: 'associate', label: 'Associate Degree (2 Years)', group: 'Undergraduate' },
  { key: 'undergraduate', label: 'Bachelor’s (BS / BFA / B.Ed / LL.B …)', group: 'Undergraduate' },
  { key: 'masters', label: 'Master’s (MA / M.Sc / MBA / M.Com …)', group: 'Graduate' },
  { key: 'mphil', label: 'M.Phil / MS', group: 'Graduate' },
  { key: 'phd', label: 'Ph.D', group: 'Graduate' },
];

const offeredSet = new Set(BIES_OFFERED.map((n) => n.trim().toLowerCase()));
const isOffered = (name) => offeredSet.has(name.trim().toLowerCase());

function groupsFor(levelKey) {
  const data = PU_PROGRAMS[levelKey] || [];
  if (levelKey === 'associate') {
    return [{ faculty: 'Associate Degree Programmes', programs: data.map((name) => ({ name })) }];
  }
  return data;
}

function countFor(levelKey) {
  return groupsFor(levelKey).reduce((sum, g) => sum + g.programs.length, 0);
}

export default function PuProgramsBrowser() {
  const [level, setLevel] = useState('undergraduate');
  const [query, setQuery] = useState('');
  const [onlyBies, setOnlyBies] = useState(false);

  const q = query.trim().toLowerCase();

  // When searching, look across ALL levels so a visitor can find a subject quickly.
  const results = useMemo(() => {
    const levels = q ? LEVELS.map((l) => l.key) : [level];
    return levels
      .map((lk) => ({
        level: LEVELS.find((l) => l.key === lk),
        groups: groupsFor(lk)
          .map((g) => ({
            faculty: g.faculty,
            programs: g.programs.filter(
              (p) =>
                (!q || p.name.toLowerCase().includes(q) || g.faculty.toLowerCase().includes(q)) &&
                (!onlyBies || isOffered(p.name)),
            ),
          }))
          .filter((g) => g.programs.length > 0),
      }))
      .filter((r) => r.groups.length > 0);
  }, [level, q, onlyBies]);

  const total = results.reduce((s, r) => s + r.groups.reduce((t, g) => t + g.programs.length, 0), 0);

  return (
    <div className="pu-browser">
      <div className="pu-tabs" role="tablist" aria-label="Programme level">
        {['Undergraduate', 'Graduate'].map((grp) => (
          <div className="pu-tab-group" key={grp}>
            <span className="pu-tab-group-label">{grp} Programmes</span>
            <div className="pu-tab-row">
              {LEVELS.filter((l) => l.group === grp).map((l) => (
                <button
                  key={l.key}
                  type="button"
                  role="tab"
                  aria-selected={!q && level === l.key}
                  className={`pu-tab${!q && level === l.key ? ' active' : ''}`}
                  onClick={() => { setLevel(l.key); setQuery(''); }}
                >
                  {l.label} <span className="pu-count">{countFor(l.key)}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pu-tools">
        <input
          type="search"
          className="pu-search"
          placeholder="Search a subject, e.g. Computer Science, Psychology, Commerce…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search programmes"
        />
        <label className="pu-check">
          <input type="checkbox" checked={onlyBies} onChange={(e) => setOnlyBies(e.target.checked)} />
          Show only programmes offered at BIES
        </label>
      </div>

      <p className="pu-summary">
        {q
          ? `${total} programme(s) matching “${query.trim()}” across all levels`
          : `${total} programme(s) — ${LEVELS.find((l) => l.key === level).label}`}
      </p>

      {results.length === 0 && (
        <p className="empty-state">
          {onlyBies
            ? 'No programme in this list is currently marked as offered at BIES PWD Campus. Please contact the admission office for the latest list.'
            : 'No programme found. Try a different subject name.'}
        </p>
      )}

      {results.map((r) => (
        <div key={r.level.key} className="pu-level">
          {q && <h3 className="pu-level-title">{r.level.group} · {r.level.label}</h3>}
          <div className="pu-grid">
            {r.groups.map((g) => (
              <div className="pu-faculty" key={g.faculty}>
                <h4>{r.level.key === 'associate' ? g.faculty : `Faculty of ${g.faculty}`}</h4>
                <ul>
                  {g.programs.map((p) => (
                    <li key={p.name}>
                      <span>{p.name}</span>
                      {p.fifth && <span className="pu-tag" title="5th-semester entry available after a 2-year Associate Degree / ADP">5th-sem entry</span>}
                      {isOffered(p.name) && <span className="pu-tag pu-tag-bies">Offered at BIES</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
