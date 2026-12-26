import React from "react";
import { BlockMath } from "react-katex";
import { MathBody, MathText } from "@/components/Math";

/**
 * 問題文・ヒントの文を、書いたとおりの段落で描く（2026-12-27）。
 *
 * MathText は 1 行ぶんの部品で、改行を空白にしてしまう。そのため問題文に入れた
 * 空行・表（| で始まる行）・単独行の $$...$$ が、画面では 1 段落につぶれていた。
 * 改行の無い文は、これまでどおり MathText だけで描く。
 *
 * 中に div が入るので、<p> の中では使わない（外側は div にする）。
 */
export function MathLines({ text }: { text: string }) {
  const trimmed = text.trim();
  if (!trimmed.includes("\n")) return <MathText text={text} />;
  return (
    <>
      {trimmed.split(/\n\s*\n/).map((para, i) => (
        <div key={i} className={i > 0 ? "mt-3" : undefined}>
          {splitBlocks(para).map((block, j) => {
            if (block.kind === "table") {
              return (
                <div key={j} className="overflow-x-auto">
                  <MathBody text={block.text} />
                </div>
              );
            }
            if (block.kind === "display") {
              return (
                <div key={j} className="overflow-x-auto overflow-y-hidden">
                  <BlockMath math={block.text} />
                </div>
              );
            }
            if (block.kind === "bullet") {
              return (
                <div key={j} style={{ paddingLeft: "1em", textIndent: "-1em" }}>
                  ・<MathText text={block.text} />
                </div>
              );
            }
            return (
              <div key={j}>
                <MathText text={block.text} />
              </div>
            );
          })}
        </div>
      ))}
    </>
  );
}

type Block = { kind: "line" | "bullet" | "table" | "display"; text: string };

/** 1 段落を、ふつうの行・箇条書き・表のかたまり・単独行の数式に分ける。 */
function splitBlocks(para: string): Block[] {
  const blocks: Block[] = [];
  for (const raw of para.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const last = blocks[blocks.length - 1];
    const display = line.match(/^\$\$([^$]+)\$\$$/);
    if (line.startsWith("|")) {
      if (last?.kind === "table") last.text += `\n${line}`;
      else blocks.push({ kind: "table", text: line });
    } else if (display) {
      blocks.push({ kind: "display", text: display[1] });
    } else if (line.startsWith("- ")) {
      blocks.push({ kind: "bullet", text: line.slice(2) });
    } else {
      blocks.push({ kind: "line", text: line });
    }
  }
  return blocks;
}
