import { useEffect, useState } from 'react';
import { view, invoke } from '@forge/bridge';
import River from './River.jsx';
import { sampleRelease } from './sampleRelease.js';
import { fetchReleaseIssues } from './jira.js';

// Shows the sample river first. Once the macro has a config with a Jira
// project key and fix version, it loads that release instead and falls
// back to the sample if Jira can't be read. Under the river it shows the
// release story from the 'story' resolver (src/index.js).
export default function App() {
  const [release, setRelease] = useState(sampleRelease);
  const [note, setNote] = useState('Sample release. Point the macro at a fix version to see real issues.');
  const [story, setStory] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const context = await view.getContext();
        const config = context?.extension?.config ?? {};
        if (!config.projectKey || !config.fixVersion) return;
        setNote(`Loading ${config.fixVersion} from Jira…`);
        const real = await fetchReleaseIssues(config.projectKey, config.fixVersion);
        if (cancelled) return;
        setRelease(real);
        setNote(real.issues.length ? '' : `No issues found in ${config.fixVersion}.`);
      } catch (err) {
        if (!cancelled) setNote(`Showing the sample river. Jira said: ${err.message}`);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setStory('');
    invoke('story', { release })
      .then((res) => { if (!cancelled && res?.text) setStory(res.text); })
      .catch(() => {}); // the river still shows without a story
    return () => { cancelled = true; };
  }, [release]);

  return (
    <main className="rr">
      <River release={release} />
      {story && <p className="rr-story">{story}</p>}
      {note && <p className="rr-note">{note}</p>}
    </main>
  );
}
