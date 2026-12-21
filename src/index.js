// Backend for the macro. The river draws in the browser and reads Jira
// through @forge/bridge; the browser then asks this resolver for the
// release story to show under the river.
import Resolver from '@forge/resolver';
import { plainStory } from './story.js';

const resolver = new Resolver();

resolver.define('ping', () => ({ ok: true, at: new Date().toISOString() }));

// Payload: { release: { version, issues: [{ key, summary, type, done, resolved }] } }
// Returns: { text, source } where source is 'plain'. To try the AI version,
// see src/story-llm.js (it is billed, so it is not wired in by default).
resolver.define('story', ({ payload }) => {
  const release = payload?.release ?? {};
  const issues = Array.isArray(release.issues) ? release.issues.slice(0, 300) : [];
  return plainStory({ version: release.version, issues });
});

export const handler = resolver.getDefinitions();
