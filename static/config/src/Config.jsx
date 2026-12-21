// Macro settings: which Jira project and fix version the river shows.
// Saved with view.submit({ config }); the river reads it back from
// context.extension.config (see static/river/src/App.jsx).
import { useEffect, useState } from 'react';
import { view, requestJira } from '@forge/bridge';

async function loadVersions(projectKey) {
  const res = await requestJira(`/rest/api/3/project/${encodeURIComponent(projectKey)}/versions`, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Jira said ${res.status}`);
  const versions = await res.json();
  // Unreleased first, then newest released.
  return versions
    .filter((v) => !v.archived)
    .sort((a, b) => Number(a.released) - Number(b.released) || (b.releaseDate ?? '').localeCompare(a.releaseDate ?? ''))
    .map((v) => ({ name: v.name, released: v.released }));
}

export default function Config() {
  const [projectKey, setProjectKey] = useState('');
  const [fixVersion, setFixVersion] = useState('');
  const [versions, setVersions] = useState([]);
  const [hint, setHint] = useState('');

  useEffect(() => {
    view.getContext().then((ctx) => {
      const saved = ctx?.extension?.config ?? {};
      setProjectKey(saved.projectKey ?? '');
      setFixVersion(saved.fixVersion ?? '');
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const key = projectKey.trim().toUpperCase();
    if (!key) { setVersions([]); setHint(''); return; }
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const list = await loadVersions(key);
        if (cancelled) return;
        setVersions(list);
        setHint(list.length ? `${list.length} versions in ${key}` : `No versions found in ${key}. You can still type one.`);
      } catch (err) {
        if (!cancelled) { setVersions([]); setHint(`Couldn't load versions (${err.message}). You can still type one.`); }
      }
    }, 400);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [projectKey]);

  const save = (e) => {
    e.preventDefault();
    view.submit({ config: { projectKey: projectKey.trim().toUpperCase(), fixVersion: fixVersion.trim() } });
  };

  return (
    <form className="rc" onSubmit={save}>
      <label className="rc-field">
        <span>Jira project key</span>
        <input value={projectKey} onChange={(e) => setProjectKey(e.target.value)} placeholder="RR" required />
      </label>
      <label className="rc-field">
        <span>Fix version</span>
        <input list="rc-versions" value={fixVersion} onChange={(e) => setFixVersion(e.target.value)} placeholder="v2.4" required />
        <datalist id="rc-versions">
          {versions.map((v) => (
            <option key={v.name} value={v.name}>{v.released ? 'released' : 'unreleased'}</option>
          ))}
        </datalist>
      </label>
      {hint && <p className="rc-hint">{hint}</p>}
      <div className="rc-actions">
        <button type="button" className="rc-secondary" onClick={() => view.close()}>Cancel</button>
        <button type="submit" className="rc-primary">Save</button>
      </div>
    </form>
  );
}
