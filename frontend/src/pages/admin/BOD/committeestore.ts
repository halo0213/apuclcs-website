import { useCallback, useEffect, useMemo, useState } from "react";

export interface CommitteeMember {
  id: string;
  nameZh: string;
  nameEn: string;
  position: string;
  group: string;
}

export const GROUP_PRESETS = [
  "决策层",
  "活动策划",
  "外务",
  "小组组长",
];

export const POSITION_PRESETS = ["主席", "副主席", "财政", "秘书", "活动策划委员", "外务总监", "外务委员", "华乐组长", "舞蹈组长", "扯铃组长", "辩论组长", "媒体组长", "书法组长", "二十四节令鼓组长", "成员"];
const POSITION_ORDER = POSITION_PRESETS;

const STORAGE_KEY = "clcs.committee.members";

export const newId = () => `m_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

export const loadCommitteeMembers = (): CommitteeMember[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CommitteeMember[]) : [];
  } catch {
    return [];
  }
};

/** Edits only change a working copy; nothing reaches localStorage until save() is called. */
export const useCommitteeMembers = () => {
  const [saved, setSaved] = useState<CommitteeMember[]>(loadCommitteeMembers);
  const [members, setMembers] = useState<CommitteeMember[]>(saved);

  const dirty = useMemo(() => JSON.stringify(members) !== JSON.stringify(saved), [members, saved]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const add = useCallback((m: Omit<CommitteeMember, "id">) => {
    setMembers((prev) => [...prev, { ...m, id: newId() }]);
  }, []);

  const addMany = useCallback((list: Omit<CommitteeMember, "id">[]) => {
    setMembers((prev) => [...prev, ...list.map((m) => ({ ...m, id: newId() }))]);
  }, []);

  const update = useCallback((id: string, m: Omit<CommitteeMember, "id">) => {
    setMembers((prev) => prev.map((x) => (x.id === id ? { ...m, id } : x)));
  }, []);

  const remove = useCallback((id: string) => {
    setMembers((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const clear = useCallback(() => setMembers([]), []);

  const save = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
    setSaved(members);
  }, [members]);

  const discard = useCallback(() => setMembers(saved), [saved]);

  return { members, dirty, add, addMany, update, remove, clear, save, discard };
};

const positionRank = (p: string) => {
  const i = POSITION_ORDER.findIndex((k) => p === k);
  return i === -1 ? POSITION_ORDER.length : i;
};

/** One row per group (preset order first, then any custom groups), members sorted by position. */
export const groupMembers = (members: CommitteeMember[]) => {
  const groups = new Map<string, CommitteeMember[]>();
  for (const m of members) {
    const key = m.group.trim() || "未分组";
    groups.set(key, [...(groups.get(key) ?? []), m]);
  }
  const groupRank = (g: string) => {
    const i = GROUP_PRESETS.indexOf(g);
    return i === -1 ? GROUP_PRESETS.length : i;
  };
  return [...groups.entries()]
    .sort((a, b) => groupRank(a[0]) - groupRank(b[0]))
    .map(([group, list]) => ({
      group,
      members: [...list].sort((a, b) => positionRank(a.position) - positionRank(b.position)),
    }));
};

const LEADER_TIERS = [["副主席"], ["外务总监"], ["秘书", "财政"], ["主席"]];

/** 决策层 is laid out top-down: 主席, 副主席, 外务总监, 秘书与财政. Other groups are chunked three per row. */
export const committeeSections = (members: CommitteeMember[]) =>
  groupMembers(members).map(({ group, members: list }) => {
    if (group === "决策层") {
      const tiers: CommitteeMember[][] = [[], [], [], [], []];
      for (const m of list) {
        const i = LEADER_TIERS.findIndex((keys) => keys.some((k) => m.position.includes(k)));
        tiers[i === -1 ? 4 : i === 3 ? 0 : i + 1].push(m);
      }
      return { group, rows: tiers.filter((t) => t.length > 0) };
    }
    const rows: CommitteeMember[][] = [];
    for (let i = 0; i < list.length; i += 3) rows.push(list.slice(i, i + 3));
    return { group, rows };
  });
