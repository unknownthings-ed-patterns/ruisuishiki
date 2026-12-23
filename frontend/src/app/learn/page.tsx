"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useState } from "react";
import { MathText } from "@/components/Math";
import { OperatorFootprintView } from "@/components/OperatorFootprintView";
import {
  groupKokugoByGenre,
  KOKUGO_GENRE_INTRO,
  KOKUGO_GENRE_LABEL,
  kokugoGenreGroupKey,
  kokugoSeriesHref,
  STATIC_KOKUGO_CATALOG,
  type KokugoCatalogEntry,
} from "@/lib/kokugoCatalog";
import {
  buildStepOpIndex,
  type CatalogEntry,
  resolveSeriesId,
  type SeriesSubject,
  stepOpFromIndex,
  STATIC_CATALOG,
  SUBJECT_GROUP_LABEL,
  SUBJECT_ORDER,
  peekCatalogFocus,
  clearCatalogFocus,
} from "@/lib/seriesCatalog";
import {
  calculateLearningStatsFromHistory,
  calculateOperatorView,
  getResumeIndex,
  type LearningStats,
  type OperatorViewData,
  loadAllHistory,
  loadSeriesCompletions,
  loadSeriesHistory,
  saveSeriesCompletion,
  selectRevisitCandidate,
  type RevisitCandidate,
} from "@/lib/storage";
import {
  listTeacherSeries,
  type TeacherSeriesSummary,
} from "@/lib/teacherStorage";

type CatalogWithProgress = {
  entry: CatalogEntry;
  resumeIndex: number;
  total: number;
};

type KokugoCatalogWithProgress = {
  entry: KokugoCatalogEntry;
  resumeIndex: number;
  total: number;
};

const COLLAPSED_GROUPS_KEY = "ruisuishiki:catalog_collapsed";

function catalogCardDomId(seriesId: string): string {
  return `catalog-${seriesId}`;
}

function catalogGroupDomId(groupKey: string): string {
  return `catalog-group-${groupKey}`;
}

/** 折りたたみキー。topicGroup なし／教師作成は常時展開なので null。 */
function groupKeyForSeries(
  math: CatalogWithProgress[],
  kokugo: KokugoCatalogWithProgress[],
  seriesId: string,
): string | null {
  const mathItem = math.find((item) => item.entry.series.id === seriesId);
  if (mathItem?.entry.topicGroup) {
    return `${mathItem.entry.subject}|${mathItem.entry.topicGroup}`;
  }
  const kokugoItem = kokugo.find((item) => item.entry.series.id === seriesId);
  if (kokugoItem) return kokugoGenreGroupKey(kokugoItem.entry.genreId);
  return null;
}

/**
 * 小学校算数は「小学校算数」を大見出しにし、学習指導要領の4領域（数と計算／
 * 測定・変化と関係／図形／データの活用）を折りたためる中見出しにする（2026-12-19）。
 * 折りたたみキーは `${subject}|__domain`。
 */
const ELEM_HEADING = "小学校算数";
function isElemSubject(subject: SeriesSubject): boolean {
  return subject.startsWith("elem_");
}
function domainGroupKey(subject: SeriesSubject): string {
  return `${subject}|__domain`;
}
function domainLabel(subject: SeriesSubject): string {
  return SUBJECT_GROUP_LABEL[subject].replace(/^小学校算数\s*/, "");
}

/** topicGroup ごとにまとめる（順序は入力順を維持）。 */
function groupByTopic(
  entries: CatalogWithProgress[],
): { topicGroup: string | undefined; items: CatalogWithProgress[] }[] {
  const map = new Map<string | undefined, CatalogWithProgress[]>();
  for (const item of entries) {
    const key = item.entry.topicGroup;
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(item);
  }
  return [...map.entries()].map(([topicGroup, items]) => ({
    topicGroup,
    items,
  }));
}

export default function LearnIndex() {
  const [catalog, setCatalog] = useState<CatalogWithProgress[]>([]);
  const [kokugoCatalog, setKokugoCatalog] = useState<
    KokugoCatalogWithProgress[]
  >([]);
  const [teacherSeries, setTeacherSeries] = useState<TeacherSeriesSummary[]>([]);
  const [stats, setStats] = useState<LearningStats | null>(null);
  const [operatorView, setOperatorView] = useState<OperatorViewData | null>(null);
  const [revisit, setRevisit] = useState<RevisitCandidate | null>(null);
  const [hasHydrated, setHasHydrated] = useState(false);
  // 折りたたまれたグループ（key は `${subject}|${topicGroup}` または `kokugo|${genreId}`）。
  // デフォルトは「全グループ畳む。ただし進行中の系列を含むグループだけ自動展開」。
  // 手動でトグルした履歴がある（localStorage 保存済み）なら、その状態を尊重。
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(
    new Set(),
  );
  // おわりのページから ?focus=seriesId で戻ったとき、その系列カードへ着地する。
  const [focusId, setFocusId] = useState<string | null>(null);

  useEffect(() => {
    // 静的カタログ各系列について履歴を読み、進度を計算
    const withProgress = STATIC_CATALOG.map((entry) => {
      const history = loadSeriesHistory(entry.series.id);
      const resume = getResumeIndex(
        history,
        entry.series.steps.map((s) => s.id),
      );
      return {
        entry,
        resumeIndex: resume,
        total: entry.series.steps.length,
      };
    });
    setCatalog(withProgress);

    const kokugoWithProgress = STATIC_KOKUGO_CATALOG.map((entry) => {
      const history = loadSeriesHistory(entry.series.id);
      const resume = getResumeIndex(
        history,
        entry.series.steps.map((s) => s.id),
      );
      return {
        entry,
        resumeIndex: resume,
        total: entry.series.steps.length,
      };
    });
    setKokugoCatalog(kokugoWithProgress);

    const revisitCandidate = selectRevisitCandidate(
      withProgress.map((item) => {
        const seriesId = item.entry.series.id;
        const records = loadSeriesHistory(seriesId);
        const completionDates = loadSeriesCompletions(seriesId);
        return {
          seriesId,
          completed: item.resumeIndex >= item.total,
          records,
          completionDates,
        };
      }),
    );
    setRevisit(revisitCandidate);
    if (revisitCandidate) {
      // 旧形式の完了履歴を、再訪後も残る専用キーへ一度だけ移行する。
      const completions = loadSeriesCompletions(revisitCandidate.seriesId);
      if (completions.length === 0) {
        saveSeriesCompletion(
          revisitCandidate.seriesId,
          revisitCandidate.completedAt,
        );
      }
    }
    setTeacherSeries(listTeacherSeries());
    const allHistory = loadAllHistory();
    const opIndex = buildStepOpIndex();
    setStats(calculateLearningStatsFromHistory(allHistory));
    setOperatorView(
      calculateOperatorView(
        allHistory,
        (seriesId, stepId) => stepOpFromIndex(opIndex, seriesId, stepId),
        Date.now(),
        resolveSeriesId,
      ),
    );

    // 折りたたみ状態を決定
    let resolvedCollapsed: Set<string> | null = null;
    if (typeof window !== "undefined") {
      try {
        const raw = window.localStorage.getItem(COLLAPSED_GROUPS_KEY);
        if (raw) {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr)) {
            // 保存済みの状態を尊重（手動操作の履歴がある）
            resolvedCollapsed = new Set(arr);
          }
        }
      } catch {
        // localStorage 不可でも続行
      }
    }

    if (resolvedCollapsed === null) {
      // 初訪問・未操作：全グループを畳む。ただし進行中の系列を含むグループだけ展開
      const allGroupKeys = new Set<string>();
      const groupsWithInProgress = new Set<string>();
      for (const item of withProgress) {
        if (isElemSubject(item.entry.subject)) {
          const dk = domainGroupKey(item.entry.subject);
          allGroupKeys.add(dk);
          if (item.resumeIndex > 0 && item.resumeIndex < item.total) {
            groupsWithInProgress.add(dk);
          }
        }
        const tg = item.entry.topicGroup;
        if (!tg) continue;
        const key = `${item.entry.subject}|${tg}`;
        allGroupKeys.add(key);
        const inProgress =
          item.resumeIndex > 0 && item.resumeIndex < item.total;
        if (inProgress) groupsWithInProgress.add(key);
      }
      for (const item of kokugoWithProgress) {
        const key = kokugoGenreGroupKey(item.entry.genreId);
        allGroupKeys.add(key);
        const inProgress =
          item.resumeIndex > 0 && item.resumeIndex < item.total;
        if (inProgress) groupsWithInProgress.add(key);
      }
      resolvedCollapsed = new Set(
        [...allGroupKeys].filter((key) => !groupsWithInProgress.has(key)),
      );
    }

    const urlFocus =
      typeof window !== "undefined"
        ? peekCatalogFocus(window.location.search)
        : null;
    if (urlFocus) {
      // 着地のために一時展開するだけ。手動トグルの履歴（localStorage）は上書きしない。
      const focusGroup = groupKeyForSeries(
        withProgress,
        kokugoWithProgress,
        urlFocus,
      );
      if (focusGroup) resolvedCollapsed.delete(focusGroup);
      const focusEntry = withProgress.find((it) => it.entry.series.id === urlFocus);
      if (focusEntry && isElemSubject(focusEntry.entry.subject)) {
        resolvedCollapsed.delete(domainGroupKey(focusEntry.entry.subject));
      }
    }
    setFocusId(urlFocus);
    setCollapsedGroups(resolvedCollapsed);
    setHasHydrated(true);
  }, []);

  useLayoutEffect(() => {
    if (!hasHydrated || !focusId) return;
    const cardId = catalogCardDomId(focusId);
    const groupKey = groupKeyForSeries(catalog, kokugoCatalog, focusId);
    const groupId = groupKey ? catalogGroupDomId(groupKey) : null;

    const scrollToFocus = (): boolean => {
      const card = document.getElementById(cardId);
      const target = card ?? (groupId ? document.getElementById(groupId) : null);
      if (!target) return false;
      target.scrollIntoView({
        block: "center",
        behavior: "auto",
      });
      clearCatalogFocus();
      return true;
    };

    // Next の「遷移後に先頭へ戻す」が後から走るので、数回追いかけて着地を守る。
    scrollToFocus();
    const delays = [0, 50, 150, 400];
    const timers = delays.map((ms) => window.setTimeout(scrollToFocus, ms));
    return () => {
      for (const t of timers) window.clearTimeout(t);
    };
  }, [hasHydrated, focusId, catalog, kokugoCatalog, collapsedGroups]);

  function toggleGroup(key: string) {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(
            COLLAPSED_GROUPS_KEY,
            JSON.stringify([...next]),
          );
        } catch {
          // ignore
        }
      }
      return next;
    });
  }

  return (
    <main className="flex min-h-screen flex-col items-center px-6 py-16">
      <div className="w-full max-w-3xl flex flex-col gap-14">
        {/* ヘッダー */}
        <header className="flex flex-col items-center text-center gap-4">
          <p
            className="text-muted"
            style={{ fontSize: "13px", letterSpacing: "0.3em" }}
          >
            まなぶ
          </p>
          <h1
            className="font-serif text-foreground"
            style={{
              fontSize: "clamp(32px, 4vw, 48px)",
              letterSpacing: "0.08em",
            }}
          >
            系列カタログ
          </h1>
          <p
            className="text-muted max-w-prose"
            style={{ fontSize: "clamp(15px, 1rem, 16px)", lineHeight: 2 }}
          >
            算数・数学、そしてことばの系列へ。
            <br className="hidden sm:inline" />
            戸田の系列原則で編まれた問題を、ひとつずつ歩いてみてください。
          </p>
        </header>

        {hasHydrated && revisit && (() => {
          const item = catalog.find(
            ({ entry }) => entry.series.id === revisit.seriesId,
          );
          if (!item) return null;
          return (
            <section
              className="rounded-lg border border-accent/40 p-5 sm:p-6 flex flex-col gap-3"
              style={{ background: "var(--surface)" }}
              aria-label="そろそろ再訪"
            >
              <span
                className="text-accent"
                style={{ fontSize: "11px", letterSpacing: "0.2em" }}
              >
                そろそろ再訪
              </span>
              <h2
                className="font-serif text-foreground"
                style={{ fontSize: "19px", letterSpacing: "0.05em" }}
              >
                <MathText text={item.entry.series.title} />
              </h2>
              <p className="text-muted" style={{ fontSize: "14px", lineHeight: 1.9 }}>
                この系列を歩いてから {revisit.daysSinceCompletion}日。
                もういちど歩くと、記憶がつよくなるころです。
                <br />
                思い出しにくいのは、効いているしるし。
              </p>
              <Link
                href={`/learn/play/?seriesId=${revisit.seriesId}&fresh=1`}
                className="self-start inline-flex items-center justify-center rounded-lg border border-accent px-5 py-3 text-accent hover:bg-accent/5 transition-colors"
                style={{ fontSize: "13px", letterSpacing: "0.1em" }}
              >
                もういちど歩く →
              </Link>
            </section>
          );
        })()}

        {/* 算数・数学の足あと（オペレータを主役にする） */}
        {hasHydrated &&
          stats &&
          operatorView &&
          (stats.lifetimeCorrect > 0 ||
            operatorView.footprints.some(
              (footprint) =>
                footprint.addressed > 0 || footprint.deepThought > 0,
            )) && (
          <section
            className="rounded-lg border border-border p-5 sm:p-6 flex flex-col gap-4"
            style={{ background: "var(--surface)" }}
            aria-label="算数・数学の足あと"
          >
            <span className="text-muted" style={{ fontSize: "11px", letterSpacing: "0.2em" }}>
              算数・数学の足あと
            </span>
            <OperatorFootprintView data={operatorView} stats={stats} />
          </section>
        )}

        {/* 国語：トップ「国語」→ ジャンル（俳句／詩／物語…）で折りたたみ。
            数学カタログ（LearnerSeries）とは別型なので独立セクション＋/learn/haiku。 */}
        {hasHydrated && kokugoCatalog.length > 0 && (
          <section className="flex flex-col gap-4" aria-label="国語">
            <h2
              className="text-foreground"
              style={{ fontSize: "13px", letterSpacing: "0.3em" }}
            >
              国語
            </h2>
            <div className="flex flex-col gap-3">
              {groupKokugoByGenre(
                kokugoCatalog.map((item) => ({
                  ...item,
                  genreId: item.entry.genreId,
                })),
              ).map(({ genreId, items }) => {
                const groupKey = kokugoGenreGroupKey(genreId);
                const collapsed = collapsedGroups.has(groupKey);
                const totalSteps = items.reduce(
                  (acc, it) => acc + it.total,
                  0,
                );
                const doneSteps = items.reduce(
                  (acc, it) => acc + Math.min(it.resumeIndex, it.total),
                  0,
                );
                const intro = KOKUGO_GENRE_INTRO[genreId];
                return (
                  <div
                    key={groupKey}
                    id={catalogGroupDomId(groupKey)}
                    className="flex flex-col gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => toggleGroup(groupKey)}
                      className="flex items-center justify-between gap-3 text-left py-2 -mx-2 px-2 rounded-md hover:bg-surface/60 transition-colors"
                      aria-expanded={!collapsed}
                      aria-controls={`group-kokugo-${genreId}`}
                    >
                      <span className="flex items-baseline gap-3 min-w-0">
                        <span
                          aria-hidden
                          className="text-muted"
                          style={{
                            fontSize: "10px",
                            display: "inline-block",
                            transform: collapsed
                              ? "rotate(-90deg)"
                              : "rotate(0deg)",
                            transition: "transform 150ms ease",
                          }}
                        >
                          ▼
                        </span>
                        <span
                          className="text-muted"
                          style={{
                            fontSize: "11px",
                            letterSpacing: "0.25em",
                          }}
                        >
                          {KOKUGO_GENRE_LABEL[genreId]}
                        </span>
                      </span>
                      <span
                        className="text-muted tnum shrink-0"
                        style={{ fontSize: "11px" }}
                      >
                        {items.length} 系列・{doneSteps}/{totalSteps} 問
                      </span>
                    </button>
                    {!collapsed && (
                      <div
                        id={`group-kokugo-${genreId}`}
                        className="flex flex-col gap-3"
                      >
                        {intro && (
                          <p
                            className="text-muted -mt-1"
                            style={{ fontSize: "13px", lineHeight: 1.8 }}
                          >
                            {intro}
                          </p>
                        )}
                        <ol className="flex flex-col gap-3">
                          {items.map((item) => (
                            <KokugoCatalogCard
                              key={item.entry.series.id}
                              item={item}
                              focused={focusId === item.entry.series.id}
                            />
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 静的カタログ：subject（学年領域）でグループ化、topicGroup で折りたたみ可能 */}
        {!hasHydrated ? (
          <p className="text-muted" style={{ fontSize: "13px" }}>
            読み込んでいます…
          </p>
        ) : (
          (() => {
            // subject ごとに分類してから、SUBJECT_ORDER の順に並べる
            const grouped = new Map<SeriesSubject, typeof catalog>();
            for (const item of catalog) {
              const key = item.entry.subject;
              if (!grouped.has(key)) grouped.set(key, []);
              grouped.get(key)!.push(item);
            }
            const renderBody = (subject: SeriesSubject) => {
              const byTopic = groupByTopic(grouped.get(subject)!);
              return (
                    <div className="flex flex-col gap-3">
                      {byTopic.map(({ topicGroup, items }) => {
                        if (!topicGroup) {
                          // topicGroup なし → カードを直接並べる（折りたたまない）
                          return (
                            <ol
                              key="_no_topic"
                              className="flex flex-col gap-3"
                            >
                              {items.map((item) => (
                                <CatalogCard
                                  key={item.entry.series.id}
                                  item={item}
                                  focused={focusId === item.entry.series.id}
                                />
                              ))}
                            </ol>
                          );
                        }
                        // topicGroup ありの場合 → 折りたたみ可能
                        const groupKey = `${subject}|${topicGroup}`;
                        const collapsed = collapsedGroups.has(groupKey);
                        const totalSteps = items.reduce(
                          (acc, it) => acc + it.total,
                          0,
                        );
                        const doneSteps = items.reduce(
                          (acc, it) => acc + Math.min(it.resumeIndex, it.total),
                          0,
                        );
                        return (
                          <div
                            key={groupKey}
                            id={catalogGroupDomId(groupKey)}
                            className="flex flex-col gap-3"
                          >
                            <button
                              type="button"
                              onClick={() => toggleGroup(groupKey)}
                              className="flex items-center justify-between gap-3 text-left py-2 -mx-2 px-2 rounded-md hover:bg-surface/60 transition-colors"
                              aria-expanded={!collapsed}
                              aria-controls={`group-${subject}-${topicGroup}`}
                            >
                              <span className="flex items-baseline gap-3 min-w-0">
                                <span
                                  aria-hidden
                                  className="text-muted"
                                  style={{
                                    fontSize: "10px",
                                    display: "inline-block",
                                    transform: collapsed
                                      ? "rotate(-90deg)"
                                      : "rotate(0deg)",
                                    transition: "transform 150ms ease",
                                  }}
                                >
                                  ▼
                                </span>
                                <span
                                  className="text-muted"
                                  style={{
                                    fontSize: "11px",
                                    letterSpacing: "0.25em",
                                  }}
                                >
                                  {topicGroup}
                                </span>
                              </span>
                              <span
                                className="text-muted tnum shrink-0"
                                style={{ fontSize: "11px" }}
                              >
                                {items.length} 系列・{doneSteps}/{totalSteps} 問
                              </span>
                            </button>
                            {!collapsed && (
                              <ol
                                id={`group-${subject}-${topicGroup}`}
                                className="flex flex-col gap-3"
                              >
                                {items.map((item) => (
                                  <CatalogCard
                                    key={item.entry.series.id}
                                    item={item}
                                    focused={focusId === item.entry.series.id}
                                  />
                                ))}
                              </ol>
                            )}
                          </div>
                        );
                      })}
                    </div>
              );
            };
            const heading = (label: string) => (
              <h2
                className="text-foreground"
                style={{
                  fontSize: "13px",
                  letterSpacing: "0.3em",
                }}
              >
                {label}
              </h2>
            );
            const present = SUBJECT_ORDER.filter((s) => grouped.has(s));
            const elemSubjects = present.filter(isElemSubject);
            const out: React.ReactNode[] = [];
            for (const subject of present) {
              if (isElemSubject(subject)) {
                if (subject !== elemSubjects[0]) continue;
                out.push(
                  <section key="elem" className="flex flex-col gap-4">
                    {heading(ELEM_HEADING)}
                    <div className="flex flex-col gap-4">
                      {elemSubjects.map((es) => {
                        const dk = domainGroupKey(es);
                        const collapsed = collapsedGroups.has(dk);
                        const items = grouped.get(es)!;
                        const totalSteps = items.reduce((a, it) => a + it.total, 0);
                        const doneSteps = items.reduce(
                          (a, it) => a + Math.min(it.resumeIndex, it.total),
                          0,
                        );
                        return (
                          <div key={dk} id={catalogGroupDomId(dk)} className="flex flex-col gap-3">
                            <button
                              type="button"
                              onClick={() => toggleGroup(dk)}
                              className="flex items-center justify-between gap-3 text-left py-2 -mx-2 px-2 rounded-md hover:bg-surface/60 transition-colors border-b border-border"
                              aria-expanded={!collapsed}
                              aria-controls={`domain-${es}`}
                            >
                              <span className="flex items-baseline gap-3 min-w-0">
                                <span
                                  aria-hidden
                                  className="text-muted"
                                  style={{
                                    fontSize: "10px",
                                    display: "inline-block",
                                    transform: collapsed ? "rotate(-90deg)" : "rotate(0deg)",
                                    transition: "transform 150ms ease",
                                  }}
                                >
                                  ▼
                                </span>
                                <span
                                  className="text-foreground"
                                  style={{ fontSize: "13px", letterSpacing: "0.2em" }}
                                >
                                  {domainLabel(es)}
                                </span>
                              </span>
                              <span className="text-muted tnum shrink-0" style={{ fontSize: "11px" }}>
                                {items.length} 系列・{doneSteps}/{totalSteps} 問
                              </span>
                            </button>
                            {!collapsed && <div id={`domain-${es}`}>{renderBody(es)}</div>}
                          </div>
                        );
                      })}
                    </div>
                  </section>,
                );
                continue;
              }
              out.push(
                <section key={subject} className="flex flex-col gap-4">
                  {heading(SUBJECT_GROUP_LABEL[subject])}
                  {renderBody(subject)}
                </section>,
              );
            }
            return out;
          })()
        )}

        {/* 教師作成カタログ */}
        {hasHydrated && teacherSeries.length > 0 && (
          <section className="flex flex-col gap-4">
            <h2
              className="text-foreground"
              style={{ fontSize: "13px", letterSpacing: "0.3em" }}
            >
              あなたが作った系列
            </h2>
            <ol className="flex flex-col gap-3">
              {teacherSeries.map((s) => (
                <li
                  key={s.id}
                  id={catalogCardDomId(s.id)}
                  style={{ scrollMarginBlock: "24vh" }}
                >
                  <Link
                    href={`/learn/play/?seriesId=${s.id}`}
                    className={`block rounded-lg border p-5 transition-colors hover:border-accent ${
                      focusId === s.id ? "border-accent" : "border-border"
                    }`}
                    style={{ background: "var(--surface)" }}
                  >
                    <div className="flex items-baseline justify-between gap-3 mb-2 flex-wrap">
                      <span
                        className="text-accent tnum"
                        style={{
                          fontSize: "12px",
                          letterSpacing: "0.2em",
                        }}
                      >
                        教師作成・{s.patternId}
                      </span>
                      <span
                        className="text-muted tnum"
                        style={{ fontSize: "12px" }}
                      >
                        全 {s.stepsCount} 問
                      </span>
                    </div>
                    <p
                      className="font-serif text-foreground"
                      style={{ fontSize: "17px", letterSpacing: "0.06em" }}
                    >
                      <MathText text={s.title} />
                    </p>
                    <p
                      className="mt-1.5 text-muted truncate"
                      style={{ fontSize: "13px" }}
                    >
                      <MathText text={s.subtitle} />
                    </p>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* 戻る */}
        <Link
          href="/"
          className="self-center text-muted hover:text-foreground transition-colors"
          style={{ fontSize: "13px", letterSpacing: "0.1em" }}
        >
          ← ホームに戻る
        </Link>
      </div>
    </main>
  );
}

/**
 * 国語カタログのカード 1 枚。数学の CatalogCard と同型の進度表示。
 * ルートだけ /learn/haiku（KokugoSeries 専用プレイヤー）。
 */
function KokugoCatalogCard({
  item,
  focused = false,
}: {
  item: KokugoCatalogWithProgress;
  focused?: boolean;
}) {
  const { entry, resumeIndex, total } = item;
  const isCompleted = resumeIndex >= total;
  const inProgress = resumeIndex > 0 && !isCompleted;
  const href = inProgress
    ? kokugoSeriesHref(entry.series.id)
    : kokugoSeriesHref(entry.series.id, { fresh: true });
  return (
    <li
      id={catalogCardDomId(entry.series.id)}
      style={{ scrollMarginBlock: "24vh" }}
    >
      <Link
        href={href}
        className={`block rounded-lg border p-5 sm:p-6 transition-colors hover:border-accent ${
          focused ? "border-accent" : "border-border"
        }`}
        style={{ background: "var(--surface)" }}
      >
        <div className="flex items-baseline justify-between gap-3 mb-2 flex-wrap">
          <p className="flex flex-wrap items-center gap-2 min-w-0">
            <span
              className="font-serif text-foreground"
              style={{
                fontSize: "clamp(17px, 1.25rem, 20px)",
                letterSpacing: "0.06em",
              }}
            >
              <MathText text={entry.series.title} />
            </span>
            {entry.badge && (
              <span
                className="rounded border border-accent/40 px-2 py-0.5 text-accent shrink-0"
                style={{ fontSize: "11px", letterSpacing: "0.08em" }}
              >
                {entry.badge}
              </span>
            )}
          </p>
          {isCompleted && (
            <span className="text-success tnum" style={{ fontSize: "12px" }}>
              ✓ {total}/{total}
            </span>
          )}
          {inProgress && (
            <span className="text-muted tnum" style={{ fontSize: "12px" }}>
              {resumeIndex}/{total} 解いた
            </span>
          )}
          {!isCompleted && !inProgress && (
            <span className="text-muted tnum" style={{ fontSize: "12px" }}>
              全 {total} 問
            </span>
          )}
        </div>
        {entry.series.drivingQuestion && (
          <p
            className="text-foreground/85 mb-2"
            style={{
              fontSize: "13px",
              lineHeight: 1.7,
              fontStyle: "italic",
            }}
          >
            「<MathText text={entry.series.drivingQuestion} />」
          </p>
        )}
        <p
          className="text-muted"
          style={{
            fontSize: "12px",
            letterSpacing: "0.1em",
            lineHeight: 1.6,
          }}
        >
          <MathText text={entry.shortDescription} />
        </p>
        {inProgress && (
          <div className="mt-3">
            <span
              className="text-accent"
              style={{
                fontSize: "12px",
                letterSpacing: "0.15em",
              }}
            >
              続きから →
            </span>
          </div>
        )}
      </Link>
    </li>
  );
}

/**
 * 静的カタログのカード 1 枚（系列）。
 * 折りたたみ可能なグループ内でも、グループ外でも同じ見た目で使う。
 */
function CatalogCard({
  item,
  focused = false,
}: {
  item: CatalogWithProgress;
  focused?: boolean;
}) {
  const { entry, resumeIndex, total } = item;
  const isCompleted = resumeIndex >= total;
  const inProgress = resumeIndex > 0 && !isCompleted;
  const href = inProgress
    ? `/learn/play/?seriesId=${entry.series.id}`
    : `/learn/play/?seriesId=${entry.series.id}&fresh=1`;
  return (
    <li
      id={catalogCardDomId(entry.series.id)}
      style={{ scrollMarginBlock: "24vh" }}
    >
      <Link
        href={href}
        className={`block rounded-lg border p-5 sm:p-6 transition-colors hover:border-accent ${
          focused ? "border-accent" : "border-border"
        }`}
        style={{ background: "var(--surface)" }}
      >
        {/* 上段：タイトル + ステータス */}
        <div className="flex items-baseline justify-between gap-3 mb-2 flex-wrap">
          <p
            className="font-serif text-foreground"
            style={{
              fontSize: "clamp(17px, 1.25rem, 20px)",
              letterSpacing: "0.06em",
            }}
          >
            <MathText text={entry.series.title} />
          </p>
          {isCompleted && (
            <span
              className="text-success tnum"
              style={{ fontSize: "12px" }}
            >
              ✓ {total}/{total}
            </span>
          )}
          {inProgress && (
            <span
              className="text-muted tnum"
              style={{ fontSize: "12px" }}
            >
              {resumeIndex}/{total} 解いた
            </span>
          )}
          {!isCompleted && !inProgress && (
            <span
              className="text-muted tnum"
              style={{ fontSize: "12px" }}
            >
              全 {total} 問
            </span>
          )}
        </div>
        {/* 中段：中心の問い（駆動質問、発見者向けの動機づけ） */}
        {entry.series.drivingQuestion && (
          <p
            className="text-foreground/85 mb-2"
            style={{
              fontSize: "13px",
              lineHeight: 1.7,
              fontStyle: "italic",
            }}
          >
            「<MathText text={entry.series.drivingQuestion} />」
          </p>
        )}
        {/* 下段：概念ラベル（回帰者向けのナビゲーション） */}
        <p
          className="text-muted"
          style={{
            fontSize: "12px",
            letterSpacing: "0.1em",
            lineHeight: 1.6,
          }}
        >
          <MathText text={entry.shortDescription} />
        </p>
        {inProgress && (
          <div className="mt-3">
            <span
              className="text-accent"
              style={{
                fontSize: "12px",
                letterSpacing: "0.15em",
              }}
            >
              続きから →
            </span>
          </div>
        )}
      </Link>
    </li>
  );
}
