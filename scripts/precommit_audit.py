#!/usr/bin/env python3
"""推理式：コミット前の機械チェック一括実行（CLAUDE.md「コミット前の機械チェック」の実体）。

使い方:
    python3 scripts/precommit_audit.py                     # 全 series*.ts を対象
    python3 scripts/precommit_audit.py seriesCalculus.ts   # 対象系列を絞る（新規系列を書いたらこれ）
    python3 scripts/precommit_audit.py --terms 中点 内分    # 背骨で「既存」と書いた語の実在確認（11）

どこから実行してもよい（パスはこのファイルの位置から解決する）。

出力の読み方:
    NG   … 直してからコミットする（終了コード 1）
    要目視 … 機械では白黒つかない。表示された候補を自分の目で確かめる
    OK   … 通過

CLAUDE.md 側には「何を守るか」を書き、「どう確かめるか」はこのスクリプトが持つ。
チェックを増やすときは、CLAUDE.md の原則とこのファイルの両方を更新する。
"""
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIB = os.path.join(ROOT, "frontend", "src", "lib")
APP = os.path.join(ROOT, "frontend", "src", "app")
COMPONENTS = os.path.join(ROOT, "frontend", "src", "components")
GLOSSARY = os.path.join(LIB, "glossary.ts")

OPERATORS = ["same", "inverse", "plus_alpha", "qualitative", "composite"]
AUTHORED = r'(?:formulaPreview|questionText|text|derivation|drivingQuestion|subtitle|short)'

results = []


def report(num, title, status, lines=()):
    results.append((num, title, status))
    mark = {"OK": "OK  ", "NG": "NG  ", "INFO": "要目視"}[status]
    print(f"\n[{num:>2}] {mark} {title}")
    for ln in list(lines)[:20]:
        print(f"        {ln}")
    if len(list(lines)) > 20:
        print(f"        … 他 {len(list(lines)) - 20} 件")


def read(path):
    with open(path, encoding="utf-8") as f:
        return f.read()


def rel(path):
    return os.path.relpath(path, ROOT)


def glossary_keys(text):
    """引用符つきキー（"1対1の対応" 等）も拾う。?" を落とすと既存語を新規と誤判定する（C16 の教訓）。"""
    return set(re.findall(r'^  "?([^\s":]+)"?: \{', text, re.M))


def authored_strings(text):
    """二重引用符の authored 文字列＋バッククォートの derivation を返す。"""
    out = re.findall(AUTHORED + r':\s*\n?\s*"((?:[^"\\]|\\.)*)"', text)
    out += re.findall(AUTHORED + r':\s*\n?\s*`((?:[^`\\]|\\.)*)`', text, re.S)
    return out


def strip_math(s):
    t = s.replace("\\n", "\n")
    t = re.sub(r'\$\$[^$\n]*\$\$', '', t)
    return re.sub(r'\$[^$\n]*\$', '', t)


def main():
    argv = sys.argv[1:]
    terms = []
    if "--terms" in argv:
        i = argv.index("--terms")
        terms = argv[i + 1:]
        argv = argv[:i]

    explicit = bool(argv)   # 対象を明示したときだけ、棚卸し系のチェックを NG（ゲート）にする
    if argv:
        targets = [os.path.join(LIB, os.path.basename(a)) for a in argv]
        missing = [t for t in targets if not os.path.exists(t)]
        if missing:
            sys.exit("対象ファイルが見つからない: " + ", ".join(rel(m) for m in missing))
    else:
        targets = sorted(
            p for p in (
                os.path.join(LIB, f) for f in os.listdir(LIB)
                if f.startswith("series") and f.endswith(".ts") and not f.endswith(".test.ts")
            )
            # 系列データだけを対象にする（seriesBuilder / seriesCatalog 等の基盤コードは除く）
            if 'variationFromPrevious: "' in read(p)
        )

    def gate(bad):
        """既存の積み残しがある品質チェック。全系列スイープでは棚卸し表示、対象指定時はゲート。"""
        if not bad:
            return "OK"
        return "NG" if explicit else "INFO"

    gloss = read(GLOSSARY)
    keys = glossary_keys(gloss)
    print(f"対象: {len(targets)} ファイル（{', '.join(os.path.basename(t) for t in targets[:6])}"
          f"{' …' if len(targets) > 6 else ''}）／辞書 {len(keys)} 語")

    # 0) ヒント3層の「比較の指さし」準拠（報告ツール。CI ゲートにはしない）
    args = [sys.executable, os.path.join(HERE, "audit_hints.py")]
    if len(targets) == 1:
        args.append(os.path.basename(targets[0]))
    try:
        out = subprocess.run(args, capture_output=True, text=True, timeout=180).stdout.strip()
        tail = [l for l in out.splitlines() if l.strip()][-12:]
    except Exception as e:  # noqa: BLE001
        tail = [f"audit_hints.py の実行に失敗: {e}"]
    report(0, "ヒント3層の比較指さし準拠（audit_hints.py）", "INFO", tail)

    # 1) Layer 1 が比較指さしになっているか（step1 以外）
    cand = []
    for t in targets:
        for m in re.finditer(r'\{\s*layer: 1,\s*text:\s*"((?:[^"\\]|\\.)*)"', read(t)):
            txt = m.group(1)
            if not re.search(r'前(の|題)|比べ|同じ|ちが|違', txt):
                line = read(t)[:m.start()].count("\n") + 1
                cand.append(f"{os.path.basename(t)}:{line}  {txt[:60]}")
    report(1, "Layer 1 に比較の語が見当たらないヒント（step1 は特例なので除外して読む）",
           "INFO" if cand else "OK", cand)

    # 2) 辞書 3 セクション audit（meaning / scenes / relatedTerms）
    bad = []
    for m in re.finditer(r'^  "?([^\s":]+)"?: \{\n(.*?)^  \},', gloss, re.M | re.S):
        term, body = m.group(1), m.group(2)
        miss = [k for k in ("meaning", "scenes", "relatedTerms") if f"{k}:" not in body]
        if miss:
            bad.append(f"{term}: MISSING {', '.join(miss)}")
    report(2, "辞書エントリの 3 セクション（短い用語でも省略しない）", "NG" if bad else "OK", bad)

    # 3) authored 文字列が MathText を通らずに直書きされていないか
    raw = []
    for base in (APP, COMPONENTS):
        for dirpath, _, files in os.walk(base):
            for fn in files:
                if not fn.endswith((".tsx", ".ts")):
                    continue
                p = os.path.join(dirpath, fn)
                src = read(p)
                # タグと {…} のあいだに改行が入る書き方も拾う（2026-12-24：題名の $ の素通しをこれで見落とした）
                for m in re.finditer(r'>\s*\{((?:\w+\.)*(?:entry|series|step|s)\.(?:title|subtitle|questionText|short|text))\}\s*<', src):
                    raw.append(f"{rel(p)}:{src[:m.start(1)].count(chr(10)) + 1}  {{{m.group(1)}}}")
    report(3, "authored 文字列の直書き（MathText / MathBody を通しているか）",
           "INFO" if raw else "OK", raw)

    # 4) 5 オペレータがすべて現れるか（系列単位の確認は目視）
    lack = []
    for t in targets:
        s = read(t)
        missing = [op for op in OPERATORS if f'variationFromPrevious: "{op}"' not in s]
        if missing:
            lack.append(f"{os.path.basename(t)}: 欠け {', '.join(missing)}")
    report(4, "5 オペレータ（同・逆・＋α・質的変化・複合）がファイル内に揃っているか"
              "／※「各系列に最低1問ずつ」は目視で確かめる", gate(lack), lack)

    # 5) $__ の二重下線（KaTeX 二重下付きエラー）
    hits = []
    for p in targets + [GLOSSARY]:
        for i, line in enumerate(read(p).splitlines(), 1):
            if "$__" in line:
                hits.append(f"{rel(p)}:{i}")
    report(5, "$__ の二重下線（nCr は $_n\\mathrm{C}_r$ に揃える）", "NG" if hits else "OK", hits)

    # 6) 丸めた小数を答えさせていないか（条件つき例外あり・C1 追補8）
    rounded = []
    for t in targets:
        for i, line in enumerate(read(t).splitlines(), 1):
            if re.search(r'四捨五入|およそ.*答え|約 ?[0-9]+\.[0-9]+ ?(と答|で答)', line):
                rounded.append(f"{os.path.basename(t)}:{i}  {line.strip()[:70]}")
    report(6, "丸めた小数を答えさせていないか（例外＝整数の檻／一意な有限小数／丸めない明示）",
           "INFO" if rounded else "OK", rounded)

    # 7) 辞書キーに「・」を含むのに引用符が無い（build で初めて落ちる）
    bad = [f"glossary.ts:{i}  {l.strip()[:60]}"
           for i, l in enumerate(gloss.splitlines(), 1)
           if re.match(r'^  [^"\' ][^:]*・[^:]*: \{', l)]
    report(7, "辞書キーの「・」が引用符で囲まれていない（tsc は通り build で落ちる）",
           "NG" if bad else "OK", bad)

    # 8) 設計用語が学習者に露出していないか（「ここが胚細胞」は例外）
    leak = []
    for t in targets:
        for s in authored_strings(read(t)):
            if re.search(r'必然性の1問|合流 ?step|材料置換|オペレータ|C1[0-9]\b|\bQ[1-8]\b', s):
                if "ここが胚細胞" in s:
                    continue
                leak.append(f"{os.path.basename(t)}  {s[:70]}")
    report(8, "設計用語の学習者への露出", "INFO" if leak else "OK", leak)

    # 9) 数式の外の素の角括弧（用語リンクに食われて消える）
    stray = []
    for t in targets:
        bad_terms = set()
        for s in authored_strings(read(t)):
            bad_terms |= {m for m in re.findall(r'\[([^\[\]\n]{1,40})\]', strip_math(s))
                          if re.sub(r'\{([^{}|]+)\|[^{}|]+\}', r'\1', m) not in keys}  # ふりがな {漢字|よみ} を外して引く（2026-12-19）
        if bad_terms:
            stray.append(f"{os.path.basename(t)}: {sorted(bad_terms)}")
    report(9, "数式の外にある、辞書に無い [ ]（評価の角括弧は $...$ の中に入れる）",
           gate(stray), stray)

    # 10) 辞書キーが数字で始まるのに引用符が無い
    bad = [f"glossary.ts:{i}  {l.strip()[:60]}"
           for i, l in enumerate(gloss.splitlines(), 1)
           if re.match(r'^  [0-9][^:]*: \{', l)]
    report(10, "辞書キーの数字始まりが引用符で囲まれていない", "NG" if bad else "OK", bad)

    # 11) 背骨で「既存」と書いた語が実在するか（--terms 指定時のみ）
    if terms:
        miss = [t for t in terms if t not in keys]
        report(11, "「既存」と書いた辞書語の実在確認",
               "NG" if miss else "OK",
               [f"存在しない（＝新規として書く必要がある）: {', '.join(miss)}"] if miss
               else [f"{len(terms)} 語すべて実在"])
    else:
        report(11, "「既存」と書いた辞書語の実在確認（--terms 語1 語2 … で実行）", "OK",
               ["未指定のためスキップ"])

    # 12) derivation 内の未エスケープ ${（tsc が TS1109 で落ちる）
    unesc = []
    for t in targets:
        s_ = read(t)
        for blk in re.finditer(r'derivation:\s*`((?:[^`\\]|\\.)*)`', s_, re.S):
            for m in re.finditer(r'(?<!\\)\$\{', blk.group(1)):
                line = s_[:blk.start(1) + m.start()].count(chr(10)) + 1
                unesc.append(f"{os.path.basename(t)}:{line}")
    report(12, r"derivation 内の未エスケープ ${（\${} にするか $\;{}_n\mathrm{C}_r$ と間を空ける）",
           "NG" if unesc else "OK", unesc)

    # 13) 本文が書いた「計算の内訳」の和が合っているか（quality_bar 層7）
    #     対象は formulaPreview（内訳を書く場所）。負号・変数を含む式は機械では読めないので除く。
    wrong = []
    for t in targets:
        s = read(t)
        for m0 in re.finditer(r'formulaPreview:\s*"((?:[^"\\\\]|\\\\.)*)"', s):
            plain = m0.group(1).replace("\\\\", " ").replace("$", " ").replace(",", "")
            for m in re.finditer(
                r'(?:^|[（(：:＝\s])(\d+(?:\.\d+)?(?: *\+ *\d+(?:\.\d+)?){1,9}) *= *(\d+(?:\.\d+)?)(?![\d.])',
                plain,
            ):
                head = plain[:m.start(1)].rstrip()
                if head.endswith(("-", "−", "+", "＋", "^", "/", "*", "×", "÷")) or re.search(r'[A-Za-z]\s*$', head):
                    continue  # 負号つき・変数つきの式は機械では読めない
                tail = plain[m.end(2):].lstrip()
                if tail.startswith(("-", "−", "+", "＋", "^", "/", "*", "×", "÷")) or re.match(r'[A-Za-z]', tail):
                    continue
                parts = [float(x) for x in m.group(1).split("+")]
                if abs(sum(parts) - float(m.group(2))) > 1e-9:
                    wrong.append(f"{os.path.basename(t)}  {m.group(0).strip()}  （実際は {sum(parts):g}）")
    report(13, "formulaPreview の「a + b + c = S」型の内訳の和（answer の検算では見つからない欠陥）",
           "NG" if wrong else "OK", wrong)

    ng = [r for r in results if r[2] == "NG"]
    info = [r for r in results if r[2] == "INFO"]
    print("\n" + "=" * 60)
    print(f"NG {len(ng)} 件 / 要目視 {len(info)} 件 / OK {len(results) - len(ng) - len(info)} 件")
    if ng:
        print("NG: " + ", ".join(f"[{n}] {t}" for n, t, _ in ng))
        print("→ 直してから commit / push する")
    else:
        print("機械チェックは通過。要目視の項目を確認してから commit / push する")
    if not explicit:
        print("※ 全系列スイープ。新しく書いた系列だけを見るなら "
              "python3 scripts/precommit_audit.py <ファイル名> を使う（[4][9] がゲートになる）")
    print("※ この他に npm run build（tsc だけでは落ちない型がある）と npm test を通すこと")
    return 1 if ng else 0


if __name__ == "__main__":
    sys.exit(main())
