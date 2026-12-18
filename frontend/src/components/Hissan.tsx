/**
 * 筆算（たし算・ひき算・かけ算）を縦の形で表示する（2026-12-19 小学校算数で新設）。
 *
 * 書き方（questionText・ヒント・derivation の中にそのまま書ける。MathText が拾う）：
 *   <<HISSAN 38+7>>          … 問題の形（答えの段は空ける）
 *   <<HISSAN 38+7=45>>       … 答えまで書いた形（ヒント3層目の手本用）。くり上がりの 1 を小さく書く
 *   <<HISSAN 63-28 places>> … 位の見出し（千・百・十・一）を上に付ける（キーワードは英字。「位」は4年の字のため）
 *   <<HISSAN 24×13=312>>     … かけ算。かける数が2けた以上なら部分積の段も書く
 *
 * キーワードは英字 HISSAN（「筆算」は3年の字なので、2年の文中で学年チェックに掛からないように）。
 * 答えを書かない形は「問題そのものの形」なので、図のフェードアウト原則の対象外（毎回出してよい）。
 * 答えを書いた形（=…）は答えを明かすので、ヒント3層目・derivation だけで使う。
 */
import React from "react";

// 位の見出し。漢字の「十」「一」は小さいと＋−に見えるので、ひらがなで書く
const PLACE = ["いち", "じゅう", "ひゃく", "せん", "まん"];

export const HISSAN_RE = /<<HISSAN\s+([0-9]+)\s*([+\-−×x*])\s*([0-9]+)(?:\s*=\s*([0-9]+))?(\s+places)?\s*>>/g;

type Op = "+" | "-" | "×";

function normOp(o: string): Op {
  if (o === "+") return "+";
  if (o === "-" || o === "−") return "-";
  return "×";
}

/** くり上がり（たし算）を位ごとに求める。index 0 = 一の位から「次の位へ」のくり上がり。 */
function carriesAdd(a: number, b: number): number[] {
  const out: number[] = [];
  let c = 0;
  let x = a;
  let y = b;
  while (x > 0 || y > 0) {
    const s = (x % 10) + (y % 10) + c;
    c = s >= 10 ? 1 : 0;
    out.push(c);
    x = Math.floor(x / 10);
    y = Math.floor(y / 10);
  }
  return out;
}

function Row({
  cells,
  width,
  sign,
  small,
  color,
}: {
  cells: string[];
  width: number;
  sign?: string;
  small?: boolean;
  color?: string;
}) {
  // cells は右詰めで並べる（一の位がいちばん右）
  const pad = Array(Math.max(0, width - cells.length)).fill("");
  const all = [...pad, ...cells];
  return (
    <span style={{ display: "flex", justifyContent: "flex-end" }}>
      <span
        style={{
          width: "1.4em",
          textAlign: "center",
          fontSize: small ? "0.6em" : undefined,
        }}
      >
        {sign ?? ""}
      </span>
      {all.map((c, i) => (
        <span
          key={i}
          style={{
            width: "1.4em",
            textAlign: "center",
            fontSize: small ? "0.6em" : undefined,
            lineHeight: small ? 1.2 : undefined,
            color,
          }}
        >
          {c === "" ? "\u00a0" : c}
        </span>
      ))}
    </span>
  );
}

const digits = (n: number) => String(n).split("");

export function Hissan({
  a,
  op,
  b,
  answer,
  showPlaces,
}: {
  a: number;
  op: Op;
  b: number;
  answer?: number;
  showPlaces?: boolean;
}) {
  const partials: number[] = [];
  if (op === "×" && answer !== undefined && b >= 10) {
    String(b)
      .split("")
      .reverse()
      .forEach((d, i) => partials.push(a * Number(d) * 10 ** i));
  }
  const width = Math.max(
    String(a).length,
    String(b).length,
    answer !== undefined ? String(answer).length : 0,
    ...partials.map((p) => String(p).length),
  );
  const line = (
    <span
      style={{
        display: "block",
        borderTop: "2px solid currentColor",
        margin: "2px 0 2px 1.4em",
      }}
    />
  );
  const carries =
    op === "+" && answer !== undefined
      ? carriesAdd(a, b)
          .slice(0, width - 1)
          .map((c) => (c ? "1" : ""))
      : [];
  // くり上がりは「次の位」の上に書く → 右から 2 番目の列から
  const carryRow =
    carries.some(Boolean) ? [...carries].reverse().concat([""]) : null;

  const label =
    `筆算 ${a} ${op === "-" ? "ひく" : op === "+" ? "たす" : "かける"} ${b}` +
    (answer !== undefined ? ` 答え ${answer}` : "");

  return (
    <span
      role="img"
      aria-label={label}
      className="tnum"
      style={{
        display: "inline-block",
        fontSize: "1.25em",
        lineHeight: 1.5,
        padding: "0.3em 0.8em",
        margin: "0.4em 0",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {showPlaces && (
        <span style={{ display: "flex", justifyContent: "flex-end", marginBottom: "0.2em" }}>
          <span style={{ width: "1.4em" }} />
          {PLACE.slice(0, width)
            .reverse()
            .map((p, i) => (
              <span
                key={i}
                style={{
                  width: "2.6em",
                  margin: "0 0.12em",
                  textAlign: "center",
                  fontSize: "0.5em",
                  lineHeight: 1.6,
                  borderBottom: "1px solid currentColor",
                  whiteSpace: "nowrap",
                  opacity: 0.75,
                }}
              >
                {p}
              </span>
            ))}
        </span>
      )}
      {carryRow && <Row cells={carryRow} width={width} small color="#c0392b" />}
      <Row cells={digits(a)} width={width} />
      <Row cells={digits(b)} width={width} sign={op === "-" ? "−" : op} />
      {line}
      {partials.length > 0 && (
        <>
          {partials.map((p, i) => (
            <Row
              key={i}
              cells={
                // 部分積は位をずらして書く（右端の 0 は書かない）
                digits(p / 10 ** i).concat(Array(i).fill(""))
              }
              width={width}
            />
          ))}
          {line}
        </>
      )}
      <Row
        cells={answer !== undefined ? digits(answer) : Array(width).fill("")}
        width={width}
      />
    </span>
  );
}

/** MathText から呼ぶ：文字列を HISSAN マーカーとそれ以外に分ける。 */
export function splitHissan(
  text: string,
): ({ kind: "text"; text: string } | { kind: "hissan"; node: React.ReactNode })[] {
  const out: ({ kind: "text"; text: string } | { kind: "hissan"; node: React.ReactNode })[] = [];
  let last = 0;
  let k = 0;
  HISSAN_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = HISSAN_RE.exec(text)) !== null) {
    if (m.index > last) out.push({ kind: "text", text: text.slice(last, m.index) });
    out.push({
      kind: "hissan",
      node: (
        <span key={`h${k++}`} style={{ display: "block", textAlign: "center" }}>
          <Hissan
            a={Number(m[1])}
            op={normOp(m[2])}
            b={Number(m[3])}
            answer={m[4] !== undefined ? Number(m[4]) : undefined}
            showPlaces={Boolean(m[5])}
          />
        </span>
      ),
    });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ kind: "text", text: text.slice(last) });
  return out;
}
