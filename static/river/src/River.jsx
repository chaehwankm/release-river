// Draws one release as a river. Each Jira issue is a stream: done issues
// reach the river and widen it, open issues are still on their way (dashed).
// The lake at the right end is the release itself.
const W = 960;
const H = 340;
const MID = H / 2;
const START_X = 30;
const LAKE_X = W - 90;
const BASE_WIDTH = 8;
const STREAM_WIDTH = 5;

const centreY = (x) => MID + Math.sin(x / 130) * 26;
const smoothstep = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

// Small seeded jitter so the same release always draws the same way.
function jitter(seed, spread) {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return ((Math.abs(h) % 1000) / 1000 - 0.5) * spread;
}

function layoutStreams(issues) {
  const n = Math.max(issues.length, 1);
  const span = LAKE_X - START_X - 80;
  return issues.map((issue, i) => {
    const joinX = START_X + 50 + ((i + 0.5) * span) / n;
    const fromTop = i % 2 === 0;
    const srcX = joinX - 110 + jitter(issue.key, 50);
    const srcY = fromTop ? 22 + Math.abs(jitter(issue.key + 'y', 30)) : H - 22 - Math.abs(jitter(issue.key + 'y', 30));
    const joinY = centreY(joinX);
    const c1 = `${srcX + 30},${srcY + (fromTop ? 60 : -60)}`;
    const c2 = `${joinX - 50},${joinY + (fromTop ? -40 : 40)}`;
    return { ...issue, joinX, srcX, srcY, fromTop, d: `M${srcX},${srcY} C${c1} ${c2} ${joinX},${joinY}` };
  });
}

function riverPath(streams) {
  const joined = streams.filter((s) => s.done);
  const widthAt = (x) =>
    BASE_WIDTH + joined.reduce((w, s) => w + STREAM_WIDTH * smoothstep((x - s.joinX) / 45), 0);
  const top = [];
  const bottom = [];
  for (let x = START_X; x <= LAKE_X; x += 6) {
    const half = widthAt(x) / 2;
    top.push(`${x},${(centreY(x) - half).toFixed(1)}`);
    bottom.push(`${x},${(centreY(x) + half).toFixed(1)}`);
  }
  return `M${top.join(' L')} L${bottom.reverse().join(' L')} Z`;
}

function centreLine() {
  const pts = [];
  for (let x = START_X; x <= LAKE_X; x += 6) pts.push(`${x},${centreY(x).toFixed(1)}`);
  return `M${pts.join(' L')}`;
}

export default function River({ release }) {
  const streams = layoutStreams(release.issues);
  const done = streams.filter((s) => s.done).length;
  const total = streams.length;
  const lakeY = centreY(LAKE_X);

  return (
    <figure className="rr-figure">
      <svg
        className="rr-svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Release ${release.version}: ${done} of ${total} issues have reached the river`}
      >
        <path className="rr-river" d={riverPath(streams)} />
        <path className="rr-flow" d={centreLine()} />

        {streams.map((s) => (
          <g key={s.key} className={`rr-stream rr-stream--${s.type} ${s.done ? 'is-done' : 'is-open'}`}>
            <title>{`${s.key} · ${s.summary} · ${s.done ? 'done' : 'in progress'}`}</title>
            <path d={s.d} pathLength="1" className="rr-stream-line" />
            <circle cx={s.srcX} cy={s.srcY} r="5" className="rr-spring" />
            <text x={s.srcX} y={s.fromTop ? s.srcY - 10 : s.srcY + 18} className="rr-key">
              {s.key}
            </text>
          </g>
        ))}

        <ellipse className="rr-lake" cx={LAKE_X + 40} cy={lakeY} rx="58" ry="44" />
        <text className="rr-version" x={LAKE_X + 40} y={lakeY - 4}>{release.version}</text>
        <text className="rr-count" x={LAKE_X + 40} y={lakeY + 16}>{`${done} / ${total} in`}</text>
      </svg>
      <figcaption className="rr-legend">
        <span className="rr-chip rr-chip--story">Stories</span>
        <span className="rr-chip rr-chip--bug">Bugs</span>
        <span className="rr-chip rr-chip--task">Tasks</span>
        <span className="rr-chip rr-chip--open">Dashed: still flowing in</span>
      </figcaption>
    </figure>
  );
}
