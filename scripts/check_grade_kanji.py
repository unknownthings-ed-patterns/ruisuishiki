#!/usr/bin/env python3
"""学年別漢字チェック（小学校算数 ruisuishiki 用・2026-12-18 新設）

裁定（2026-12-18 岩井）：小学生が自分で取り組めるよう、その学年の系列は
その学年までに習う漢字だけで書く（未習の漢字はひらがな）。

使い方:
  python3 scripts/check_grade_kanji.py <series.ts> <学年1-6>
  python3 scripts/check_grade_kanji.py --text "かずを数えよう" 1

見るもの：学習者に見える authored 文字列のフィールド
  title / subtitle / drivingQuestion / questionText / unknownLabel /
  formulaPreview / text（ヒント）/ derivation / revelationLabel
  （revelationLabel は質的変化に着いたとき学習者に見える 1 行なので 2026-12-18 に追加）
数式（$...$）の中と、ふりがな記法 {漢字|よみ} の字は見ない（ふりがなは Math.tsx が <ruby> で描画する）。
「おとなの かたへ」という見出しの行から先は見ない（derivation の大人向けの節。
小学校の系列は本文を学年の言葉で書き、そのあとに保護者・教師向けの解説を普通の表記で置く
＝docs/elementary_backbone_chains_2026-12-18.md §7 裁定2。2026-12-18 追加）。配当表の外の漢字は「配当外」として別に数える
（例：「瞬」）。exit 1 = 未習の漢字あり。

配当表の正：scripts/data/grade_kanji.json（平成29年告示・2020年度施行）
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

DATA = Path(__file__).with_name("data") / "grade_kanji.json"
FIELDS = ("title", "subtitle", "drivingQuestion", "questionText",
          "unknownLabel", "formulaPreview", "text", "derivation", "revelationLabel")
ADULT_HEADING = "おとなの かたへ"  # この見出しの行から先は大人向け（学年チェックの対象外）
KANJI = re.compile(r"[\u4e00-\u9fff\u3005]")  # 々 は直前の字に従うので後で除く


def load_table() -> dict[str, int]:
    grades = json.loads(DATA.read_text(encoding="utf-8"))["grades"]
    return {ch: int(g) for g, s in grades.items() for ch in s}


RUBY = re.compile(r"\{([^{}|]+)\|([^{}|]+)\}")  # {直角|ちょっかく} ＝ふりがな付き（教科書と同じく上の学年の字も可）


def strip_adult(s: str) -> str:
    """「おとなの かたへ」の見出しを含む行から先を落とす。"""
    i = s.find(ADULT_HEADING)
    if i < 0:
        return s
    j = s.rfind("\n", 0, i)
    return s[: j + 1] if j >= 0 else ""


def strip_math(s: str) -> str:
    s = strip_adult(s)
    s = RUBY.sub(" ", s)
    s = re.sub(r"\$\$.*?\$\$", " ", s, flags=re.S)
    return re.sub(r"\$[^$]*\$", " ", s)


def extract(src: str) -> list[tuple[int, str, str]]:
    """(行番号, フィールド名, 文字列) を返す。'...' "..." `...` の3種。"""
    out = []
    pat = re.compile(
        r"\b(" + "|".join(FIELDS) + r")\s*:\s*"
        r"(\"(?:\\.|[^\"\\])*\"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)",
        re.S)
    for m in pat.finditer(src):
        line = src.count("\n", 0, m.start()) + 1
        out.append((line, m.group(1), m.group(2)[1:-1]))
    return out


def check(items, grade: int, table: dict[str, int]):
    bad = []
    for line, field, s in items:
        for ch in KANJI.findall(strip_math(s)):
            if ch == "々":
                continue
            g = table.get(ch)
            if g is None or g > grade:
                bad.append((line, field, ch, g))
    return bad


def main(argv: list[str]) -> int:
    table = load_table()
    if len(argv) == 3 and argv[0] == "--text":
        items, grade = [(0, "text", argv[1])], int(argv[2])
    elif len(argv) == 2:
        items = extract(Path(argv[0]).read_text(encoding="utf-8"))
        grade = int(argv[1])
    else:
        print(__doc__)
        return 2
    bad = check(items, grade, table)
    if not bad:
        print(f"OK：{grade}年までの漢字だけで書かれている（{len(items)} 文字列）")
        return 0
    from collections import Counter
    cnt = Counter((ch, g) for _, _, ch, g in bad)
    print(f"NG：{grade}年で未習の漢字 {len(cnt)} 種 / {len(bad)} 箇所")
    for (ch, g), n in cnt.most_common():
        where = "配当外" if g is None else f"{g}年"
        lines = sorted({l for l, _, c, _ in bad if c == ch})[:8]
        print(f"  {ch}（{where}）×{n}  行 {lines}")
    return 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
