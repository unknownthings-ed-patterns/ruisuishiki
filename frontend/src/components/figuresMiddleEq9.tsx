/**
 * 中学代数 系列9「等式の性質と方程式の解」の図（背骨 docs/middle_equations_design.md §2）。
 * マーカー：<<MS9_BALANCE>>（step1）・<<MS9_BOTH_PANS>>（step7）。
 * どちらの図にも、缶 1 個の重さ（問うている値）は書かない。缶には「?」だけを書く。
 * 本の天びん（直方体の物体・8 g と 12 g の分銅）とは別の物（缶）・別の分銅で描く。
 */

type PanItem = { kind: "can" } | { kind: "weight"; label: string; accent?: boolean };

const CAN_W = 20;
const CAN_H = 30;
const WEIGHT_W = 38;
const GAP = 3;

function itemWidth(it: PanItem) {
  return it.kind === "can" ? CAN_W : WEIGHT_W;
}

/** 皿の上に品物を左から並べる。cx は皿の中心、y は皿の上面。 */
function PanItems({ items, cx, y }: { items: PanItem[]; cx: number; y: number }) {
  const stroke = "var(--foreground)";
  const accent = "var(--accent)";
  const muted = "var(--muted)";
  const total = items.reduce((s, it) => s + itemWidth(it), 0) + GAP * (items.length - 1);
  let x = cx - total / 2;
  return (
    <g>
      {items.map((it, i) => {
        const x0 = x;
        x += itemWidth(it) + GAP;
        if (it.kind === "can") {
          return (
            <g key={i}>
              <rect x={x0} y={y - CAN_H} width={CAN_W} height={CAN_H} rx="3" fill="none" stroke={accent} strokeWidth="1.6" />
              <ellipse cx={x0 + CAN_W / 2} cy={y - CAN_H} rx={CAN_W / 2} ry="3" fill="none" stroke={accent} strokeWidth="1.2" />
              <text x={x0 + CAN_W / 2} y={y - 10} fontSize="13" fill={accent} textAnchor="middle" fontWeight="700">?</text>
            </g>
          );
        }
        const h = 26;
        return (
          <g key={i}>
            <path
              d={`M ${x0 + 4} ${y} L ${x0 + WEIGHT_W - 4} ${y} L ${x0 + WEIGHT_W - 8} ${y - h} L ${x0 + 8} ${y - h} Z`}
              fill="none"
              stroke={it.accent ? muted : stroke}
              strokeWidth="1.4"
              strokeDasharray={it.accent ? "3 2" : undefined}
            />
            <text x={x0 + WEIGHT_W / 2} y={y - 8} fontSize="10" fill={it.accent ? muted : stroke} textAnchor="middle">{it.label}</text>
          </g>
        );
      })}
    </g>
  );
}

/** つり合った天びんの土台と梁・皿。 */
function BalanceFrame({ leftCx, rightCx, panY }: { leftCx: number; rightCx: number; panY: number }) {
  const stroke = "var(--foreground)";
  const mid = (leftCx + rightCx) / 2;
  return (
    <g>
      {/* 皿 */}
      <path d={`M ${leftCx - 78} ${panY} Q ${leftCx} ${panY + 16} ${leftCx + 78} ${panY}`} fill="none" stroke={stroke} strokeWidth="1.6" />
      <path d={`M ${rightCx - 78} ${panY} Q ${rightCx} ${panY + 16} ${rightCx + 78} ${panY}`} fill="none" stroke={stroke} strokeWidth="1.6" />
      {/* 皿の支柱と梁 */}
      <line x1={leftCx} y1={panY + 8} x2={leftCx} y2={panY + 30} stroke={stroke} strokeWidth="1.4" />
      <line x1={rightCx} y1={panY + 8} x2={rightCx} y2={panY + 30} stroke={stroke} strokeWidth="1.4" />
      <line x1={leftCx} y1={panY + 30} x2={rightCx} y2={panY + 30} stroke={stroke} strokeWidth="2.2" />
      {/* 支点と土台 */}
      <polygon points={`${mid},${panY + 30} ${mid - 16},${panY + 62} ${mid + 16},${panY + 62}`} fill="none" stroke={stroke} strokeWidth="1.6" />
      <line x1={mid - 50} y1={panY + 64} x2={mid + 50} y2={panY + 64} stroke={stroke} strokeWidth="2" />
    </g>
  );
}

/** 系列9 step1：缶 4 個と 15 g がのった左の皿、15 g・20 g・16 g がのった右の皿。缶の重さは「?」。 */
export function Ms9Balance() {
  const muted = "var(--muted)";
  const leftCx = 100;
  const rightCx = 300;
  const panY = 90;
  return (
    <svg
      viewBox="0 0 400 200"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="つり合った天びん。左の皿に同じ重さの缶が 4 個と 15 グラムの分銅、右の皿に 15 グラム、20 グラム、16 グラムの分銅がのっている。両方の皿にある 15 グラムの分銅は点線で示されている。缶 1 個の重さは書かれていない"
    >
      <PanItems
        cx={leftCx}
        y={panY + 4}
        items={[{ kind: "can" }, { kind: "can" }, { kind: "can" }, { kind: "can" }, { kind: "weight", label: "15g", accent: true }]}
      />
      <PanItems
        cx={rightCx}
        y={panY + 4}
        items={[{ kind: "weight", label: "15g", accent: true }, { kind: "weight", label: "20g" }, { kind: "weight", label: "16g" }]}
      />
      <BalanceFrame leftCx={leftCx} rightCx={rightCx} panY={panY} />
      <text x="200" y="22" fontSize="12" fill={muted} textAnchor="middle">つり合っている</text>
      <text x="200" y="190" fontSize="12" fill={muted} textAnchor="middle">両方の皿から同じものを取りのぞいたら？</text>
    </svg>
  );
}

/** 系列9 step7：両方の皿に缶がある天びん。左に缶 5 個と 6 g、右に缶 2 個と 30 g。缶の重さは「?」。 */
export function Ms9BothPans() {
  const muted = "var(--muted)";
  const leftCx = 100;
  const rightCx = 300;
  const panY = 90;
  return (
    <svg
      viewBox="0 0 400 200"
      className="w-full h-auto"
      style={{ maxWidth: 400 }}
      role="img"
      aria-label="つり合った天びん。左の皿に同じ重さの缶が 5 個と 6 グラムの分銅、右の皿に同じ缶が 2 個と 30 グラムの分銅がのっている。缶 1 個の重さは書かれていない"
    >
      <PanItems
        cx={leftCx}
        y={panY + 4}
        items={[{ kind: "can" }, { kind: "can" }, { kind: "can" }, { kind: "can" }, { kind: "can" }, { kind: "weight", label: "6g" }]}
      />
      <PanItems
        cx={rightCx}
        y={panY + 4}
        items={[{ kind: "can" }, { kind: "can" }, { kind: "weight", label: "30g" }]}
      />
      <BalanceFrame leftCx={leftCx} rightCx={rightCx} panY={panY} />
      <text x="200" y="22" fontSize="12" fill={muted} textAnchor="middle">つり合っている</text>
      <text x="200" y="190" fontSize="12" fill={muted} textAnchor="middle">両方の皿にある「同じもの」は、分銅だけ？</text>
    </svg>
  );
}
