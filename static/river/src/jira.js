// Next step (Dec 10-12): read the Jira issues in one fix version.
// requestJira runs as the person viewing the page, so they only see issues
// they can see in Jira. Needs the read:jira-work scope and the app installed
// in Jira on the same site (forge install -p jira).
import { requestJira } from '@forge/bridge';

const quote = (value) => `"${String(value).replace(/["\\]/g, '\\$&')}"`;

function normaliseType(name = '') {
  const n = name.toLowerCase();
  if (n.includes('bug')) return 'bug';
  if (n.includes('story') || n.includes('feature')) return 'story';
  if (n.includes('task') || n.includes('chore')) return 'task';
  return 'other';
}

export async function fetchReleaseIssues(projectKey, versionName, { limit = 300 } = {}) {
  const jql =
    `project = ${quote(projectKey)} AND fixVersion = ${quote(versionName)} ` +
    'ORDER BY resolutiondate ASC, created ASC';
  const fields = 'summary,issuetype,status,resolutiondate';

  const issues = [];
  let nextPageToken;
  do {
    const params = new URLSearchParams({ jql, fields, maxResults: '100' });
    if (nextPageToken) params.set('nextPageToken', nextPageToken);
    // /rest/api/3/search was removed; /search/jql pages with nextPageToken.
    const res = await requestJira(`/rest/api/3/search/jql?${params}`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) throw new Error(`Jira search failed (${res.status})`);
    const data = await res.json();
    issues.push(...(data.issues ?? []));
    nextPageToken = data.isLast ? undefined : data.nextPageToken;
  } while (nextPageToken && issues.length < limit);

  return {
    version: versionName,
    source: 'jira',
    issues: issues.map((issue) => ({
      key: issue.key,
      summary: issue.fields?.summary ?? '',
      type: normaliseType(issue.fields?.issuetype?.name),
      done: issue.fields?.status?.statusCategory?.key === 'done',
      resolved: issue.fields?.resolutiondate ?? null,
    })),
  };
}
