type Pt = [number, number]
type Kind = 'step' | 'anchor' | 'decision' | 'agent'

interface Node {
  /** Centre x, centre y, width, height, in diagram units. */
  box: [number, number, number, number]
  text: string[]
  kind?: Kind
  color?: string
}

// The ribbon hues, one per agent.
const [VIOLET, PINK, ORANGE, AMBER] = ['#7E5DFF', '#E8399A', '#F0592A', '#D17B00']

const NODES: Node[] = [
  { box: [1049, 73, 208, 62], text: ['Agent Orchestrator'], kind: 'anchor' },
  { box: [241, 237, 212, 62], text: ['Clinical Trials Agent'], kind: 'agent', color: VIOLET },
  { box: [516, 237, 202, 62], text: ['Forecasting Agent'], kind: 'agent', color: PINK },
  { box: [823, 237, 188, 62], text: ['Payments Agent'], kind: 'agent', color: ORANGE },
  { box: [1119, 237, 248, 62], text: ['Patient Monitoring Agent'], kind: 'agent', color: AMBER },
  { box: [241, 341, 210, 66], text: ['Clinical Trial Data &', 'Workflows'] },
  { box: [516, 341, 260, 62], text: ['Forecasting Data & Models'] },
  { box: [823, 341, 272, 62], text: ['Payment Records & Services'] },
  { box: [1119, 341, 238, 62], text: ['Patient Monitoring Data'] },
  { box: [801, 468, 224, 66], text: ['Context Processing &', 'Response Generation'] },
  { box: [801, 575, 254, 66], text: ['Output Validation & Policy', 'Checks'] },
  { box: [801, 680, 262, 62], text: ['Human Approval Required?'], kind: 'decision' },
  { box: [671, 852, 196, 66], text: ['User Reviews', 'Recommendation'] },
  { box: [671, 956, 148, 62], text: ['Approved?'], kind: 'decision' },
  { box: [696, 1127, 256, 62], text: ['Execute Authorised Action'] },
  { box: [417, 1229, 236, 62], text: ['Revise / Reject Request'] },
  { box: [808, 1229, 216, 62], text: ['Present AI Response'] },
  { box: [536, 1334, 194, 66], text: ['User / Healthcare', 'Professional'] },
  { box: [808, 1334, 270, 62], text: ['Activity History & Audit Trail'] },
  { box: [536, 1440, 224, 66], text: ['IQVIA Unified Product', 'Interface'], kind: 'anchor' },
  { box: [494, 1545, 248, 62], text: ['AI Request Interpretation'] },
]

const LINKS: Pt[][] = [
  [[453, 1514], [453, 1494], [115, 1494], [115, 125], [980, 125], [980, 106]],
  [[1015, 104], [1015, 145], [241, 145], [241, 204]],
  [[1050, 104], [1050, 165], [516, 165], [516, 204]],
  [[1084, 104], [1084, 186], [823, 186], [823, 204]],
  [[1119, 104], [1119, 204]],
  [[241, 268], [241, 306]],
  [[516, 268], [516, 308]],
  [[823, 268], [823, 308]],
  [[1119, 268], [1119, 308]],
  [[241, 374], [241, 415], [734, 415], [734, 433]],
  [[516, 372], [516, 395], [778, 395], [778, 433]],
  [[823, 372], [823, 433]],
  [[1119, 372], [1119, 395], [867, 395], [867, 433]],
  [[801, 501], [801, 540]],
  [[801, 608], [801, 646]],
  [[757, 711], [757, 731], [671, 731], [671, 817]],
  [[844, 711], [844, 1196]],
  [[671, 885], [671, 923]],
  [[646, 987], [646, 1008], [417, 1008], [417, 1196]],
  [[696, 987], [696, 1094]],
  [[696, 1158], [696, 1178], [772, 1178], [772, 1196]],
  [[808, 1260], [808, 1300]],
  [[417, 1260], [417, 1387], [479, 1387], [479, 1404]],
  [[536, 1367], [536, 1404]],
  [[808, 1365], [808, 1387], [592, 1387], [592, 1404]],
  [[536, 1473], [536, 1511]],
]

const BRANCHES: { at: Pt; text: string }[] = [
  { at: [671, 765], text: 'Yes' },
  { at: [844, 957], text: 'No' },
  { at: [417, 1042], text: 'No' },
  { at: [696, 1042], text: 'Yes' },
]

/** An orthogonal polyline with softly rounded corners. */
function route(points: Pt[], r = 10) {
  let d = `M${points[0]}`
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1]
    const [x, y] = points[i]
    const [nx, ny] = points[i + 1]
    const inX = x - Math.sign(x - px) * r
    const inY = y - Math.sign(y - py) * r
    const outX = x + Math.sign(nx - x) * r
    const outY = y + Math.sign(ny - y) * r
    d += `L${inX},${inY}Q${x},${y} ${outX},${outY}`
  }
  return `${d}L${points[points.length - 1]}`
}

export function IQVIAArchitecture() {
  return (
    <figure className="mt-14">
      <div className="overflow-x-auto rounded-[12px] border border-[var(--line-strong)] bg-white">
        <svg
          viewBox="85 12 1190 1590"
          className="block w-full min-w-[820px] h-auto"
          role="img"
          aria-label="Information architecture: a user works in the IQVIA unified product interface. The request is interpreted and passed to an agent orchestrator, which routes it to the Clinical Trials, Forecasting, Payments or Patient Monitoring agent and its data. The response is generated, validated against policy, reviewed by the user when approval is required, then presented and recorded in the audit trail."
        >
          <defs>
            <marker id="ia-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M2 1L8 5L2 9" fill="none" stroke="#8a8a85" strokeWidth="1.4" />
            </marker>
          </defs>
          {LINKS.map((points, i) => (
            <path key={i} d={route(points)} fill="none" stroke="#8a8a85" strokeWidth="1.4" markerEnd="url(#ia-arrow)" />
          ))}
          {NODES.map(({ box: [x, y, w, h], text, kind = 'step', color }) => (
            <g key={text.join(' ')}>
              <rect
                x={x - w / 2}
                y={y - h / 2}
                width={w}
                height={h}
                rx={12}
                fill={kind === 'anchor' ? 'var(--ink)' : kind === 'decision' ? 'var(--bg-soft)' : '#fff'}
                stroke={color ?? (kind === 'step' ? '#c9c9c4' : 'var(--ink)')}
                strokeWidth={kind === 'agent' ? 2.5 : 1.4}
                strokeDasharray={kind === 'decision' ? '6 4' : undefined}
              />
              {text.map((line, i) => (
                <text
                  key={line}
                  x={x}
                  y={y + (i - (text.length - 1) / 2) * 20}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={17}
                  fontWeight={600}
                  fill={kind === 'anchor' ? '#fff' : 'var(--ink)'}
                >
                  {line}
                </text>
              ))}
            </g>
          ))}
          {BRANCHES.map(({ at: [x, y], text }, i) => (
            <g key={i}>
              <rect x={x - 26} y={y - 15} width={52} height={30} rx={15} fill="#fff" stroke="var(--ink)" strokeWidth={1.2} />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={15} fontWeight={600} fill="var(--ink)">
                {text}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mt-3 text-[13px] text-[var(--text-muted)]">
        Information architecture: how a request moves from the user, through the four agents, to approval and audit
      </figcaption>
    </figure>
  )
}
