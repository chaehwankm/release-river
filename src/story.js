// Plain release story: a few sentences built from the issue counts, with no
// AI and no cost. The resolver returns this by default; src/story-llm.js is
// an optional AI version that can replace it later.

const TYPE_NAMES = { story: ['story', 'stories'], bug: ['bug', 'bugs'], task: ['task', 'tasks'], other: ['other item', 'other items'] };

const plural = (n, [one, many]) => `${n} ${n === 1 ? one : many}`;

function listOf(parts) {
  if (parts.length <= 1) return parts.join('');
  return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
}

function countByType(issues) {
  const counts = {};
  for (const issue of issues) {
    const type = TYPE_NAMES[issue.type] ? issue.type : 'other';
    counts[type] = (counts[type] ?? 0) + 1;
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([type, n]) => plural(n, TYPE_NAMES[type]));
}

/**
 * @param {{ version: string, issues: Array<{key: string, summary: string, type: string, done: boolean, resolved?: string|null}> }} release
 * @returns {{ text: string, source: 'plain' }}
 */
export function plainStory(release) {
  const version = String(release?.version ?? 'This release');
  const issues = Array.isArray(release?.issues) ? release.issues : [];
  if (issues.length === 0) {
    return { text: `${version} has no issues yet.`, source: 'plain' };
  }

  const done = issues.filter((i) => i.done);
  const open = issues.filter((i) => !i.done);
  const pct = Math.round((done.length / issues.length) * 100);
  const sentences = [];

  if (open.length === 0) {
    sentences.push(`${version} is complete: ${issues.length === 1 ? 'its one issue has' : `all ${issues.length} issues have`} reached the river (${listOf(countByType(done))}).`);
  } else {
    sentences.push(`${version} is ${pct}% of the way there: ${done.length} of ${plural(issues.length, ['issue', 'issues'])} ${done.length === 1 || issues.length === 1 ? 'is' : 'are'} done.`);
  }

  const latest = done
    .filter((i) => i.resolved)
    .sort((a, b) => String(b.resolved).localeCompare(String(a.resolved)))[0];
  if (latest) sentences.push(`The latest to land was ${latest.key}, "${latest.summary}".`);

  if (open.length > 0) {
    const openBugs = open.filter((i) => i.type === 'bug').length;
    let still = `Still flowing in: ${listOf(countByType(open))}`;
    if (openBugs > 1 && openBugs === open.length) still += ', all of them bugs';
    sentences.push(`${still}.`);
  }

  return { text: sentences.join(' '), source: 'plain' };
}
