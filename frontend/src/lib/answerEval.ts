/**
 * 学習者の解答入力を安全に数値評価する評価器。
 *
 * 設計の正：docs/answer_input_extension_design.md
 *
 * 方針：
 * - `eval()` は使わない。トークナイザ＋再帰下降パーサで数式を float に評価する。
 * - 後方互換が最重要：整数・小数・分数 `a/b` は従来の `parseAnswer`（parseFloat ベース）
 *   とビット同一の結果を返す。パース不能は `null`。
 * - 拡張：π（`π`/`pi`）・根号（`√3`/`√(3)`/`sqrt(3)`）・`+ - * /`・括弧・暗黙の積。
 * - 拡張（2026-10-01・数Ⅲ・C 第6章「積分法」の裁定 Q2）：自然対数 `log`（別名 `ln`）と
 *   ネイピア数 `e`。`log` は √ と同じく次の factor に束縛（`log3/2` は log(3)/2）。
 *   累乗 `^` は足さない（e の累乗は問題の値の設計で避ける）。
 *
 * 静的配信（バックエンド無し）の制約下では、記号代数の厳密同値判定は使えないので、
 * 数値評価＋許容誤差で根号値も π 角も同じ仕組みで扱う（設計 §1〜2）。
 */

/** 判定の許容誤差。設計の判断ずみ事項①：厳密（記号入力を促す）。 */
export const ANSWER_TOL = 1e-6;

/**
 * 入力文字列の全角を半角に正規化する。
 * 日本語入力モードのまま答えても自然に通るように。
 *
 * 対応：
 * - 全角数字 ０１２３４５６７８９ → 半角 0123456789
 * - 全角ピリオド／句点 ． 。 → 半角 .
 * - 全角コンマ／読点 ， 、 → 半角 ,
 * - 全角スラッシュ ／ → 半角 /
 * - 全角マイナス／長音／ダッシュ ー − – — － → 半角 -
 * - 全角プラス ＋ → 半角 +
 * - 全角アスタリスク ＊・かけ算の記号 × → 半角 *
 * - わり算の記号 ÷ → 半角 /（2026-10-07 先生の裁定。小学校の習慣で打つ学習者が正答で落ちないように）
 * - 全角丸括弧 （ ） → 半角 ( )
 */
export function normalizeInput(input: string): string {
  return input
    // 「正しいものの番号を答える」問題で、①・③ と打たれることがある（①③ のように続けて打っても 1,3 と読む）。
    .replace(/([①-⑳])(?=[①-⑳])/g, "$1,")
    .replace(/[①-⑳]/g, (c) => String(c.charCodeAt(0) - 0x2460 + 1))
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[．。]/g, ".")
    .replace(/[，、]/g, ",")
    .replace(/／/g, "/")
    .replace(/[ー−–—―－]/g, "-")
    .replace(/＋/g, "+")
    .replace(/[＊×]/g, "*")
    .replace(/÷/g, "/")
    .replace(/（/g, "(")
    .replace(/）/g, ")");
}

// ── トークナイザ ──────────────────────────────────────────────

type Token =
  | { kind: "num"; value: number }
  | { kind: "pi" }
  | { kind: "sqrt" }
  | { kind: "log" }
  | { kind: "e" }
  | { kind: "op"; value: "+" | "-" | "*" | "/" }
  | { kind: "lparen" }
  | { kind: "rparen" };

type FactorValue = {
  value: number;
  /** π・√・log・e を含む factor か。暗黙積を num×num に広げないために使う。 */
  symbolic: boolean;
};

/** 英字の語（長いものから照合する）。 */
const WORDS: [string, Token][] = [
  ["sqrt", { kind: "sqrt" }],
  ["log", { kind: "log" }],
  ["pi", { kind: "pi" }],
  ["ln", { kind: "log" }],
  ["e", { kind: "e" }],
];

/**
 * 文字列をトークン列に分解する。未知の文字に当たったら null（＝パース不能）。
 * 空白は無視。π・√ の記号も pi・sqrt の英単語も受ける。
 */
function tokenize(s: string): Token[] | null {
  const tokens: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];

    // 空白は読み飛ばす
    if (c === " " || c === "\t" || c === "\n" || c === "\r") {
      i++;
      continue;
    }

    // 数（整数・小数。先頭ドット .5 も許容）
    if ((c >= "0" && c <= "9") || c === ".") {
      let j = i;
      let dotSeen = false;
      while (j < s.length) {
        const d = s[j];
        if (d >= "0" && d <= "9") {
          j++;
        } else if (d === "." && !dotSeen) {
          dotSeen = true;
          j++;
        } else {
          break;
        }
      }
      const text = s.slice(i, j);
      // "." 単体は数値でない
      if (text === ".") return null;
      const value = parseFloat(text);
      if (Number.isNaN(value)) return null;
      tokens.push({ kind: "num", value });
      i = j;
      continue;
    }

    // 記号 π・√
    if (c === "π") {
      tokens.push({ kind: "pi" });
      i++;
      continue;
    }
    if (c === "√") {
      tokens.push({ kind: "sqrt" });
      i++;
      continue;
    }

    // 英字の並び（sqrt / log / ln / pi / e）。大文字小文字は無視。
    // 「2elog3」「pie」のように語が続けて書かれても読めるよう、
    // 既知の語を長いものから順に前から切り出す。切り出せない文字が残れば null。
    if ((c >= "a" && c <= "z") || (c >= "A" && c <= "Z")) {
      let j = i;
      while (j < s.length) {
        const d = s[j];
        if ((d >= "a" && d <= "z") || (d >= "A" && d <= "Z")) j++;
        else break;
      }
      const run = s.slice(i, j).toLowerCase();
      let k = 0;
      while (k < run.length) {
        const w = WORDS.find(([word]) => run.startsWith(word, k));
        if (!w) return null; // 未知の英単語
        tokens.push(w[1]);
        k += w[0].length;
      }
      i = j;
      continue;
    }

    // 演算子・括弧
    if (c === "+" || c === "-" || c === "*" || c === "/") {
      tokens.push({ kind: "op", value: c });
      i++;
      continue;
    }
    if (c === "(") {
      tokens.push({ kind: "lparen" });
      i++;
      continue;
    }
    if (c === ")") {
      tokens.push({ kind: "rparen" });
      i++;
      continue;
    }

    // 未知の文字（カンマ含む。複数解の分割は呼び出し側で済ませる）
    return null;
  }
  return tokens;
}

// ── 再帰下降パーサ ────────────────────────────────────────────
//
// 文法（左から右へ評価。暗黙の積は term レベルで隣接により発生）：
//
//   expression := ('+'|'-')? term ( ('+'|'-') term )*
//   term       := factor ( ('*'|'/')? factor )*     // 演算子省略＝暗黙の積
//   factor     := ('√'|'sqrt') factor               // 根号は次の factor に束縛
//               | ('log'|'ln') factor                // 自然対数も次の factor に束縛
//               | ('-'|'+') factor                   // 単項符号
//               | primary
//   primary    := number | π | e | '(' expression ')'
//
// √ が primary でなく factor に効くので、√3/2 は (√3)/2 ではなく √(3) を作ったあと
// term 側で /2 される（= sqrt(3)/2 ≈ 0.866）。一方 2√3 は term で 2 と √3 が隣接 →
// 2 * sqrt(3)。-1/√2 は expression 単項マイナス → -(1/√2)。

class Parser {
  private pos = 0;
  constructor(private readonly tokens: Token[]) {}

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private next(): Token | undefined {
    return this.tokens[this.pos++];
  }

  /** トークンを使い切るまで式を評価。失敗（構文エラー）は例外。 */
  parse(): number {
    const value = this.parseExpression();
    if (this.pos !== this.tokens.length) {
      throw new Error("unexpected trailing tokens");
    }
    return value;
  }

  private parseExpression(): number {
    // 先頭の単項符号
    let sign = 1;
    let t = this.peek();
    while (t && t.kind === "op" && (t.value === "+" || t.value === "-")) {
      if (t.value === "-") sign = -sign;
      this.next();
      t = this.peek();
    }
    let value = sign * this.parseTerm();

    for (;;) {
      const op = this.peek();
      if (op && op.kind === "op" && (op.value === "+" || op.value === "-")) {
        this.next();
        const rhs = this.parseTerm();
        value = op.value === "+" ? value + rhs : value - rhs;
      } else {
        break;
      }
    }
    return value;
  }

  private parseTerm(): number {
    let left = this.parseFactor();
    for (;;) {
      const t = this.peek();
      if (!t) break;
      if (t.kind === "op" && (t.value === "*" || t.value === "/")) {
        this.next();
        const rhs = this.parseFactor();
        left = {
          value: t.value === "*" ? left.value * rhs.value : left.value / rhs.value,
          symbolic: left.symbolic || rhs.symbolic,
        };
      } else if (this.startsFactor(t)) {
        // 演算子なしで factor が続く＝暗黙の積。
        // ローフロア shorthand の 5π・2√3 は許すが、2 3・2(3) のような
        // num×num 形式は、桁区切り/隣接ミスを誤採点しやすいので禁止する。
        const rhs = this.parseFactor();
        if (!left.symbolic && !rhs.symbolic) {
          throw new Error("implicit num*num is not allowed");
        }
        left = {
          value: left.value * rhs.value,
          symbolic: left.symbolic || rhs.symbolic,
        };
      } else {
        break;
      }
    }
    return left.value;
  }

  /** そのトークンが factor の開始になりうるか（暗黙の積の判定に使う）。 */
  private startsFactor(t: Token): boolean {
    return (
      t.kind === "num" ||
      t.kind === "pi" ||
      t.kind === "sqrt" ||
      t.kind === "log" ||
      t.kind === "e" ||
      t.kind === "lparen"
    );
    // 注意：op('-'/'+') は暗黙の積の連結に含めない（"2-3" を 2*(-3) にしないため）。
  }

  private parseFactor(): FactorValue {
    const t = this.peek();
    if (!t) throw new Error("unexpected end of input");

    if (t.kind === "sqrt") {
      this.next();
      const inner = this.parseFactor();
      if (inner.value < 0) throw new Error("sqrt of negative");
      return { value: Math.sqrt(inner.value), symbolic: true };
    }
    if (t.kind === "log") {
      this.next();
      const inner = this.parseFactor();
      if (!(inner.value > 0)) throw new Error("log of non-positive");
      return { value: Math.log(inner.value), symbolic: true };
    }
    if (t.kind === "op" && (t.value === "-" || t.value === "+")) {
      this.next();
      const inner = this.parseFactor();
      return {
        value: t.value === "-" ? -inner.value : inner.value,
        symbolic: inner.symbolic,
      };
    }
    return this.parsePrimary();
  }

  private parsePrimary(): FactorValue {
    const t = this.next();
    if (!t) throw new Error("unexpected end of input");
    if (t.kind === "num") return { value: t.value, symbolic: false };
    if (t.kind === "pi") return { value: Math.PI, symbolic: true };
    if (t.kind === "e") return { value: Math.E, symbolic: true };
    if (t.kind === "lparen") {
      const start = this.pos;
      const value = this.parseExpression();
      const close = this.next();
      if (!close || close.kind !== "rparen") {
        throw new Error("missing closing paren");
      }
      // 括弧の中に π・√・log・e があれば、その括弧は記号を含む factor として扱う。
      // 「2(e+1)」「3(√3−1)」のような係数×括弧を暗黙の積として受けるため
      // （2026-10-01・数Ⅲ・C 積分法の背骨 Round 1 B10）。中が素の数だけの「2(3)」は従来どおり禁止。
      const symbolic = this.tokens
        .slice(start, this.pos - 1)
        .some((k) => k.kind === "pi" || k.kind === "sqrt" || k.kind === "log" || k.kind === "e");
      return { value, symbolic };
    }
    throw new Error("unexpected token in primary");
  }
}

/**
 * 学習者の入力を数値として評価する。
 *
 * 受け付ける形式：
 * - 整数・小数：「5」「-3」「0.5」「.5」（全角も OK）
 * - 分数 / 四則：「1/2」「3+4」「(1+2)*3」
 * - π：「π」「pi」「5π」「pi/6」
 * - 根号：「√3」「√(3)」「sqrt(3)」「2√3」「√3/2」
 * - 自然対数・e：「log3」「log 3」「log(3/2)」「2log3」「ln3」「e」「e-1」「1-2/e」「3e」
 *
 * 後方互換：整数・小数・`a/b` は従来の parseFloat ベースと同値。
 * パース不能・空文字・不正な構文は null。
 */
/**
 * 末尾の単位を外す（2026-10-09 先生の裁定）。
 * 画面は入力欄の横に単位を出しているが、学習者が「13人」「30本」「5cm」と単位まで打つのは自然で、
 * 従来はパース不能＝無反応（試行にも数えない）になっていた。
 * 外すのは**末尾**の「日本語の語（かな・漢字。長音は 2 文字目以降だけ）」か「既知の単位記号」だけ。
 * 先頭や途中の日本語（「約13」「13と5」）は外さず、従来どおりパース不能。
 * 長音「ー」は normalizeInput でマイナスに変わるので、正規化の前に外す。
 */
// 単位 1 つ＝日本語の語か単位記号に、2 乗・3 乗（² ³ ^2 ^3）がついてもよい。
// 「km/時」「m/秒」のように「/」で 2 つつないだ形も外す。
const UNIT_WORD =
  "(?:[ぁ-ゖァ-ヺ一-龠々〆〇][ぁ-ゖァ-ヺー一-龠々〆〇]*|[%％°℃]|mm|cm|km|mg|kg|ml|mL|dL|dl|m|g|L|ℓ|㎜|㎝|㎞|㎡|㎥)(?:\\^[23]|[²³])?";
const UNIT_SUFFIX = new RegExp(`\\s*${UNIT_WORD}(?:\\s*\\/\\s*${UNIT_WORD})?\\s*$`);
export function stripUnit(input: string): string {
  return input.replace(UNIT_SUFFIX, "");
}

/**
 * 桁区切りのカンマだけを外す（2026-10-09 先生の裁定）。
 * 従来はカンマを一律に除去していたので、「3,2」が 32、「1,7,2,8」が 1728 として通っていた。
 * 外すのは「数字のあとで、ちょうど 3 桁の数字が続くカンマ」だけ（「1,080」「30,000」「1,000,000」）。
 * それ以外のカンマは残し、tokenizer がパース不能として返す。
 */
function stripThousandsCommas(s: string): string {
  return s.replace(/(\d),(?=\d{3}(?!\d))/g, "$1");
}

export function evaluateAnswer(input: string): number | null {
  if (input == null) return null;
  // 旧 parseAnswer は桁区切り「1,080」「30,000」を通していた。その後方互換は保ち、
  // 桁区切りでないカンマ（「3,2」）だけを弾くように絞った（2026-10-09）。
  // 空白は除去せず tokenizer に任せる。これにより "2 3" を "23" に畳まず、
  // num×num の隣接ミスとして弾ける。
  // 複数解パス（judgeSolutionSet）は先にカンマで分割してから各片を渡すので無影響。
  const normalized = stripThousandsCommas(normalizeInput(stripUnit(input)));
  const tokens = tokenize(normalized);
  if (tokens === null || tokens.length === 0) return null;
  try {
    const value = new Parser(tokens).parse();
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

/**
 * 単数解の判定。`Math.abs(評価値 − 期待値) < TOL`。
 * 入力がパース不能なら false。
 */
export function judgeSingle(
  input: string,
  answer: number,
  tol: number = ANSWER_TOL,
): boolean {
  const parsed = evaluateAnswer(input);
  if (parsed === null) return false;
  return Math.abs(parsed - answer) < tol;
}

/**
 * 複数解の判定（多重集合一致）。
 *
 * - 入力を `,` で分割し、各片を evaluateAnswer に通す。
 * - 期待集合の各要素がちょうど 1 回ずつ・過不足なし・各比較は |diff| < TOL。
 * - 1 つでも評価不能／過不足／不一致なら false。
 *
 * 順不同。重複解（多重集合）は個数まで一致を要求する。
 */
export function judgeSolutionSet(
  input: string,
  solutionSet: number[],
  tol: number = ANSWER_TOL,
): boolean {
  // 空白も区切りに含めず、純粋に "," で分割（空白は evaluateAnswer 側で無視）。
  // 末尾の単位（「2, 3 cm」）は分割の前に外す。各片の単位（「2cm, 3cm」）は evaluateAnswer が外す。
  const pieces = normalizeInput(stripUnit(input))
    .split(",")
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

  // 個数が違えば即不一致（過不足を弾く）
  if (pieces.length !== solutionSet.length) return false;

  const values: number[] = [];
  for (const piece of pieces) {
    const v = evaluateAnswer(piece);
    if (v === null) return false;
    values.push(v);
  }

  // 多重集合一致：期待値それぞれに対し、未消費の入力値からちょうど 1 つ割り当てる。
  const consumed = new Array(values.length).fill(false);
  for (const expected of solutionSet) {
    let matchedIndex = -1;
    for (let k = 0; k < values.length; k++) {
      if (!consumed[k] && Math.abs(values[k] - expected) < tol) {
        matchedIndex = k;
        break;
      }
    }
    if (matchedIndex === -1) return false;
    consumed[matchedIndex] = true;
  }
  // 個数一致を確認済みなので、全期待値が割り当て成功＝過不足なし。
  return true;
}
