/**
 * 筆算（たし算・ひき算・かけ算）を縦の形で表示する（2026-12-19 小学校算数で新設）。
 *
 * 書き方（questionText・ヒント・derivation の中にそのまま書ける。MathText が拾う）：
 *   <<HISSAN 38+7>>          … 問題の形（答えの段は空ける）
 *   <<HISSAN 38+7=45>>       … 答えまで書いた形（ヒント3層目の手本用）。くり上がりの 1 を小さく書く
 *   <<HISSAN 63-28 places>> … 位の見出し（千・百・十・一）を上に付ける（キーワードは英字。「位」は4年の字のため）
 *   <<HISSAN 24×13=312>>     … かけ算。かける数が2けた以上なら部分積の段も書く
 *   <<HISSAN 84÷3>>          … わり算（わる数の右に「）」、上に商の段。2026-12-19 4年で追加）
 *   <<HISSAN 87÷4=21r3>>     … 商とあまりまで書いた形（かける・ひく・おろすの段を全部描く。r のあとがあまり）
 *   <<HISSAN 4.2+0.635=4.835>> … 小数のたし算・ひき算（位＝小数点をそろえる。2026-12-23 追加）
 *   <<HISSAN 2.6×4=10.4>>    … 小数×整数（右はしをそろえて書き、答えに小数点をうつ）
 *   <<HISSAN 7÷4=1.75>>      … わり進み（書いた商のけたまで計算する。0 をおろして続ける）
 *   <<HISSAN 17.3÷3=5r2.3>>  … 小数のあまり（あまりの小数点は、わられる数の小数点の下）
 *   <<HISSAN 7.56÷6.3=1.2>>  … わる数が小数（2026-12-23 5年で追加）。両方の小数点を同じだけ動かした形で書き、
 *                              もとの小数点と、要らなくなった頭の 0 はうすく残す
 *   <<HISSAN 5.9÷0.8=7r0.3>> … わる数が小数のあまり（あまりの小数点は、わられる数の「もとの」小数点の下）
 *
 * キーワードは英字 HISSAN（「筆算」は3年の字なので、2年の文中で学年チェックに掛からないように）。
 * 答えを書かない形は「問題そのものの形」なので、図のフェードアウト原則の対象外（毎回出してよい）。
 * 答えを書いた形（=…）は答えを明かすので、ヒント3層目・derivation だけで使う。
 */
import React from "react";

// 位の見出し。漢字の「十」「一」は小さいと＋−に見えるので、ひらがなで書く
const PLACE = ["いち", "じゅう", "ひゃく", "せん", "まん"];

const NUM = "([0-9]+(?:\\.[0-9]+)?)";
export const HISSAN_RE = new RegExp(
  `<<HISSAN\\s+${NUM}\\s*([+\\-−×x*÷/])\\s*${NUM}(?:\\s*=\\s*${NUM}(?:r${NUM})?)?(\\s+places)?\\s*>>`,
  "g",
);

type Op = "+" | "-" | "×" | "÷";

function normOp(o: string): Op {
  if (o === "+") return "+";
  if (o === "-" || o === "−") return "-";
  if (o === "÷" || o === "/") return "÷";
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

/** 小数点より右のけた数。 */
const dpOf = (x: string) => (x.split(".")[1] ?? "").length;
/** 小数点を除いた整数（"2.6" → 26）。 */
const intOf = (x: string) => Number(x.replace(".", ""));
/**
 * 数を 1 けた 1 マスに分ける。小数点は左のマスの数字につけて "4." と持つ（マスを増やさない）。
 * padTo を渡すと、小数点より右をそのけた数まで空のマスで埋める（位をそろえる）。
 */
function toCells(x: string, padTo = 0): string[] {
  const [i, f = ""] = x.split(".");
  const cells = i.split("");
  if (f) cells[cells.length - 1] += ".";
  return [...cells, ...f.split(""), ...Array(Math.max(0, padTo - f.length)).fill("")];
}

/**
 * わる数を整数にするために、小数点を右へ k けた動かす（足りないけたは 0 をおぎなう）。
 * point はもとの小数点があった列（もとが整数なら一の位の列）、hadPoint はもとに小数点があったか。
 */
function shiftPoint(x: string, k: number) {
  const [i, f = ""] = x.split(".");
  const all = i + f.padEnd(k, "0");
  const cut = i.length + k;
  const rest = all.slice(cut);
  return {
    text: all.slice(0, cut) + (rest ? `.${rest}` : ""),
    point: i.length - 1,
    hadPoint: f !== "",
  };
}

/** 小数点を動かしたあとの 1 けた。もとの小数点（ななめの線で消す）と、頭の 0 をうすく見せる。 */
function ShiftedGlyph({ c, faint, oldPoint }: { c: string; faint: boolean; oldPoint: boolean }) {
  return (
    <span style={{ position: "relative" }}>
      <span style={{ opacity: faint ? 0.35 : undefined }}>
        <Glyph c={c} />
      </span>
      {oldPoint && (
        <span
          style={{
            position: "absolute",
            left: "100%",
            bottom: "-0.05em",
            marginLeft: "0.08em",
            lineHeight: 1,
            opacity: 0.5,
          }}
        >
          .
          <span style={{ position: "absolute", left: "-0.02em", bottom: "-0.02em", fontSize: "0.6em", color: "#c0392b" }}>
            ／
          </span>
        </span>
      )}
    </span>
  );
}

/** マスの中身。"4." なら数字の右下に小数点をうつ。 */
function Glyph({ c }: { c: string }) {
  if (c === "") return <>{"\u00a0"}</>;
  if (!c.endsWith(".")) return <>{c}</>;
  return (
    <span style={{ position: "relative" }}>
      {c.slice(0, -1)}
      <span style={{ position: "absolute", left: "100%", bottom: "-0.05em", marginLeft: "0.08em", lineHeight: 1 }}>.</span>
    </span>
  );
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
          <Glyph c={c} />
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
  a: string;
  op: "+" | "-" | "×";
  b: string;
  answer?: string;
  showPlaces?: boolean;
}) {
  const da = dpOf(a);
  const db = dpOf(b);
  const mul = op === "×";
  // たし算・ひき算は小数点（位）をそろえる。かけ算は右はしをそろえる
  const D = mul ? 0 : Math.max(da, db);
  const aCells = toCells(a, D);
  const bCells = toCells(b, D);
  const ai = intOf(a);
  const bi = intOf(b);
  let ansCells: string[] | null = null;
  if (answer !== undefined) {
    if (mul) {
      // 書かれた答えではなく積の数字の並びを出す（0.8×5 は 4.0。末尾の 0 を消す前の形）
      const dp = da + db;
      const str = String(ai * bi).padStart(dp + 1, "0");
      ansCells = toCells(dp ? `${str.slice(0, -dp)}.${str.slice(-dp)}` : str);
    } else ansCells = toCells(answer, D);
  }
  const partials: number[] = [];
  if (mul && answer !== undefined && bi >= 10) {
    String(bi)
      .split("")
      .reverse()
      .forEach((d, i) => partials.push(ai * Number(d) * 10 ** i));
  }
  const width = Math.max(
    aCells.length,
    bCells.length,
    ansCells ? ansCells.length : 0,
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
      ? carriesAdd(ai * 10 ** (D - da), bi * 10 ** (D - db))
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
                  display: "flex",
                  justifyContent: "center",
                  width: "2.6em",
                  margin: "0 0.12em",
                  fontSize: "0.5em",
                  lineHeight: 1.6,
                  borderBottom: "1px solid currentColor",
                  whiteSpace: "nowrap",
                  opacity: 0.75,
                }}
              >
                {/* 字を縮めて間を空ける（「じゅう」「いち」が「じゅういち」に見えないように）。
                    font-size だとブラウザーの最小の文字サイズに当たるので transform を使う */}
                <span style={{ flex: "none", transform: "scale(0.8)" }}>{p}</span>
              </span>
            ))}
        </span>
      )}
      {carryRow && <Row cells={carryRow} width={width} small color="#c0392b" />}
      <Row cells={aCells} width={width} />
      <Row cells={bCells} width={width} sign={op === "-" ? "−" : op} />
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
        cells={ansCells ?? Array(width).fill("")}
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
          {normOp(m[2]) === "÷" ? (
            <HissanDiv
              dividend={m[1]}
              divisor={m[3]}
              quotient={m[4]}
              remainder={m[5]}
            />
          ) : (
            <Hissan
              a={m[1]}
              op={normOp(m[2]) as "+" | "-" | "×"}
              b={m[3]}
              answer={m[4]}
              showPlaces={Boolean(m[6])}
            />
          )}
        </span>
      ),
    });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ kind: "text", text: text.slice(last) });
  return out;
}

/**
 * わり算の筆算（日本の書き方）。わる数 ）わられる数、上に商。わる数が小数のときは、両方の小数点を同じだけ動かした形で書く。
 * quotient があるとき、その商のけたまで「たてる・かける・ひく・おろす」の段を描く。
 * 商がわられる数より下の位まであれば 0 をおろしてわり進む。
 * 商の途中の 0（412÷4 の十の位など）は 0 を立てて、かける・ひくの段は省く（教室の書き方）。
 */
export function HissanDiv({
  dividend: dividendRaw,
  divisor: divisorRaw,
  quotient,
  remainder,
}: {
  dividend: string;
  divisor: string;
  quotient?: string;
  remainder?: string;
}) {
  const showAnswer = quotient !== undefined;
  const shift = dpOf(divisorRaw);
  const moved = shiftPoint(dividendRaw, shift);
  const movedDivisor = shiftPoint(divisorRaw, shift);
  const dividend = moved.text;
  const divisor = Number(movedDivisor.text);
  const intLen = dividend.split(".")[0].length;
  const dp = dpOf(dividend);
  const qdp = quotient !== undefined ? dpOf(quotient) : 0;
  const n = intLen + Math.max(dp, qdp);
  const D = dividend.replace(".", "").padEnd(n, "0").split("").map(Number);
  const stop = intLen + qdp - 1; // 商のいちばん下の位の列
  const divCells = toCells(dividend, n - intLen);
  const qRow: string[] = Array(n).fill("");
  type WRow = { cells: string[]; underline: boolean };
  const work: WRow[] = [];
  let cur = 0;
  let started = false;
  for (let i = 0; i <= stop; i++) {
    cur = cur * 10 + D[i];
    const q = Math.floor(cur / divisor);
    if (!started && q === 0) {
      // 商が 1 より小さいときは、一の位から 0 を書く（0.8 の 0）
      if (i >= intLen - 1) qRow[i] = "0";
      continue;
    }
    started = true;
    qRow[i] = String(q);
    if (q === 0) {
      // 0 を立てる。かける・ひくは省き、ひいた残りの段に次の位をそのままおろす
      const last = work[work.length - 1];
      if (last && !last.underline && i < stop) {
        last.cells[i + 1] = String(D[i + 1]);
        // 頭の 0 は書かない（804÷4 の「04」→「4」）
        for (let k = 0; k <= i; k++) {
          if (last.cells[k] === "") continue;
          if (last.cells[k] === "0") last.cells[k] = "";
          else break;
        }
      }
      continue;
    }
    const p = q * divisor;
    const prod = Array(n).fill("");
    String(p).split("").reverse().forEach((d, k) => (prod[i - k] = d));
    work.push({ cells: prod, underline: true });
    cur -= p;
    const rem = Array(n).fill("");
    // ひいた残り（0 のときは書かず、おろした数だけ）＋次の位をおろす
    const shown = i < stop ? cur * 10 + D[i + 1] : cur;
    const endCol = i < stop ? i + 1 : i;
    String(shown).split("").reverse().forEach((d, k) => (rem[endCol - k] = d));
    work.push({ cells: rem, underline: false });
  }
  // 商を途中の位で止めたとき（17.3÷3=5 あまり 2.3）：残りの位をおろし、小数点をわられる数にそろえてうつ
  const lastRow = work[work.length - 1];
  // わる数が小数のときは、動かす前の小数点の列にうつ（5.9÷0.8=7 あまり 0.3）
  if (showAnswer && lastRow && (shift > 0 ? remainder !== undefined : dp > qdp)) {
    for (let k = stop + 1; k < n; k++) lastRow.cells[k] = String(D[k]);
    for (let k = moved.point; k < n && lastRow.cells[k] === ""; k++) lastRow.cells[k] = "0";
    lastRow.cells[moved.point] += ".";
  }
  if (qdp > 0) qRow[intLen - 1] += ".";
  const cell = (c: string, k: number, under?: boolean) => (
    <span
      key={k}
      style={{
        width: "1.4em",
        textAlign: "center",
        borderBottom: under && c !== "" ? "2px solid currentColor" : undefined,
      }}
    >
      <Glyph c={c} />
    </span>
  );
  const movedCells = (cells: string[], m: typeof moved, len: number) => {
    const lead = shift > 0 ? cells.findIndex((c) => c !== "0") : 0;
    return cells.map((c, k) => (
      <span key={k} style={{ width: "1.4em", textAlign: "center" }}>
        <ShiftedGlyph c={c} faint={k < lead && k < len - 1} oldPoint={shift > 0 && m.hadPoint && k === m.point} />
      </span>
    ));
  };
  const dw = movedDivisor.text.length;
  const pad = <span style={{ width: `${dw * 1.4 + 0.6}em` }} />;
  // かける段の下線は、その段の数字がある列に引く
  const rowEl = (cells: string[], under: boolean, key: number) => (
    <span key={key} style={{ display: "flex" }}>
      {pad}
      {cells.map((c, k) => cell(c, k, under))}
    </span>
  );
  const label =
    `筆算 ${dividendRaw} わる ${divisorRaw}` +
    (showAnswer ? ` 答え ${quotient}${remainder ? ` あまり ${remainder}` : ""}` : "");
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
      {rowEl(showAnswer ? qRow : Array(n).fill(""), false, -1)}
      <span style={{ display: "flex" }}>
        <span style={{ width: `${dw * 1.4}em`, display: "flex", justifyContent: "flex-end" }}>
          {shift > 0 ? movedCells(movedDivisor.text.split(""), movedDivisor, dw) : divisor}
        </span>
        <span
          style={{
            width: "0.6em",
            borderRight: "2px solid currentColor",
            borderTopRightRadius: "0.6em",
          }}
        />
        <span style={{ display: "flex", borderTop: "2px solid currentColor" }}>
          {movedCells(divCells, moved, intLen)}
        </span>
      </span>
      {showAnswer && work.map((w, k) => rowEl(w.cells, w.underline, k))}
    </span>
  );
}
