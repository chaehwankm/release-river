import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import River from './River.jsx';
import { sampleRelease } from './sampleRelease.js';
import './river.css';
import './config.css';
import './preview.css';

const mk = (prefix, items) =>
  items.map(([summary, type, done], i) => ({ key: `${prefix}-${101 + i * 3}`, summary, type, done }));

const releases = {
  'v2.3': {
    version: 'v2.3 "Ice Melt"', released: true, page: 'Release notes: v2.3',
    issues: mk('RR', [
      ['Dark mode for boards', 'story', true], ['Login loop on Safari', 'bug', true], ['Move CI to arm64', 'task', true],
      ['Bulk edit labels', 'story', true], ['Wrong totals in reports', 'bug', true], ['Audit log export', 'story', true],
      ['Retry failed webhooks', 'task', true], ['Emoji in titles', 'other', true], ['Faster board load', 'story', true],
    ]),
  },
  'v2.4': { ...sampleRelease, released: false, page: 'Release notes: v2.4' },
  'v2.5': {
    version: 'v2.5 "Snowmelt"', released: false, page: 'Planning: v2.5',
    issues: mk('RR', [
      ['Calendar view', 'story', true], ['Broken avatar upload', 'bug', true], ['Offline drafts', 'story', false],
      ['Mentions in comments', 'story', false], ['Memory leak in editor', 'bug', false], ['Upgrade React', 'task', false],
      ['Custom fields API', 'story', false], ['Keyboard shortcuts', 'story', false], ['Flaky end-to-end tests', 'task', false],
      ['Search by assignee', 'story', false], ['Date picker in Korean', 'bug', false], ['Usage analytics', 'other', false],
      ['Archive old projects', 'story', false], ['Rate limit errors', 'bug', false], ['Docs refresh', 'task', false],
      ['Team templates', 'story', false], ['Slow CSV import', 'bug', false], ['SSO setup page', 'story', false],
      ['Remove old endpoints', 'task', false], ['Weekly digest mail', 'story', false],
    ]),
  },
};

function Settings({ current, onSave, onClose }) {
  const [project, setProject] = useState('RR');
  const [version, setVersion] = useState(current);
  return (
    <div className="pv-modal" role="dialog" aria-label="Release River settings">
      <form className="rc" onSubmit={(e) => { e.preventDefault(); if (releases[version]) onSave(version); }}>
        <label className="rc-field">
          <span>Jira project key</span>
          <input value={project} onChange={(e) => setProject(e.target.value)} required />
        </label>
        <label className="rc-field">
          <span>Fix version</span>
          <input list="pv-versions" value={version} onChange={(e) => setVersion(e.target.value)} required />
          <datalist id="pv-versions">
            {['v2.5', 'v2.4', 'v2.3'].map((v) => (
              <option key={v} value={v}>{releases[v].released ? 'released' : 'unreleased'}</option>
            ))}
          </datalist>
        </label>
        <p className="rc-hint">
          {releases[version] ? `3 versions in ${project.toUpperCase() || 'RR'}` : 'In this preview, pick v2.3, v2.4 or v2.5.'}
        </p>
        <div className="rc-actions">
          <button type="button" className="rc-secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="rc-primary">Save</button>
        </div>
      </form>
    </div>
  );
}

function Preview() {
  const [v, setV] = useState('v2.4');
  const [open, setOpen] = useState(false);
  const rel = releases[v];
  return (
    <>
      <header className="pv-top">
        <h1>Release River prototype</h1>
        <p>The Confluence macro as it will draw, with made-up sample releases. It isn't on Forge yet, so nothing here reads real Jira data.</p>
        <div className="pv-switch" role="group" aria-label="Sample release">
          {Object.keys(releases).map((k) => (
            <button key={k} type="button" aria-pressed={k === v} onClick={() => setV(k)}>
              {k} · {releases[k].issues.filter((i) => i.done).length}/{releases[k].issues.length} done
            </button>
          ))}
        </div>
      </header>
      <main className="pv-page">
        <div className="pv-crumbs">Engineering space / Releases</div>
        <h2>{rel.page}</h2>
        <p className="pv-meta">Owned by you · edited just now</p>
        <div className="pv-macro">
          <div className="pv-macro-bar">
            <span>Release River</span>
            <button type="button" onClick={() => setOpen(true)}>Edit settings</button>
          </div>
          <div className="rr"><River release={rel} /></div>
        </div>
        <p className="pv-body">Hover a stream to see its work item. Solid streams are done and widen the river; dashed ones are still in progress.</p>
        {open && <Settings current={v} onSave={(k) => { setV(k); setOpen(false); }} onClose={() => setOpen(false)} />}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<Preview />);
