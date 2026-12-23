import { useMemo, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { readSheet } from "read-excel-file/browser";
import CommiteeSection, { buildCommiteeGroups } from "../../../user/features/about/CommiteeSection";
import { GROUP_PRESETS, POSITION_PRESETS, useCommitteeMembers } from "./committeestore";
import type { CommitteeMember } from "./committeestore";

const RED = "#8B1A1A";

type Draft = Omit<CommitteeMember, "id">;
const emptyDraft: Draft = { nameZh: "", nameEn: "", position: "", group: "" };

const HEADER_KEYS: Record<keyof Draft, string[]> = {
  nameZh: ["华文名字", "华文名", "中文名", "中文", "姓名", "name"],
  nameEn: ["英文名字", "英文名", "英文", "english"],
  position: ["职位", "position", "role"],
  group: ["所属组", "所属", "组别", "组", "group"],
};

const cell = (v: unknown) => (v === null || v === undefined ? "" : String(v).trim());

/** Reads the first sheet. Uses the header row to find columns; falls back to
 *  the order 华文名字 / 英文名字 / 职位 / 所属组 when there is no header. */
const parseRows = (rows: unknown[][]): Draft[] => {
  if (rows.length === 0) return [];
  const header = rows[0].map((c) => cell(c).toLowerCase());
  const find = (key: keyof Draft) => header.findIndex((h) => HEADER_KEYS[key].some((k) => h.includes(k.toLowerCase())));
  const cols = { nameZh: find("nameZh"), nameEn: find("nameEn"), position: find("position"), group: find("group") };
  const hasHeader = Object.values(cols).some((i) => i !== -1);
  const idx = hasHeader ? cols : { nameZh: 0, nameEn: 1, position: 2, group: 3 };
  return rows
    .slice(hasHeader ? 1 : 0)
    .map((r) => ({
      nameZh: idx.nameZh >= 0 ? cell(r[idx.nameZh]) : "",
      nameEn: idx.nameEn >= 0 ? cell(r[idx.nameEn]) : "",
      position: idx.position >= 0 ? cell(r[idx.position]) : "",
      group: idx.group >= 0 ? cell(r[idx.group]) : "",
    }))
    .filter((m) => m.nameZh || m.nameEn);
};

const Field = ({
  label,
  value,
  onChange,
  placeholder,
  required,
  list,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  list?: string;
}) => (
  <label className="block">
    <span className="block text-sm font-semibold text-[#2b2b2b] mb-1">
      {label} {required && <span style={{ color: RED }}>*</span>}
    </span>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      list={list}
      className="w-full rounded-lg border border-[#d8d0c0] bg-white px-3 py-2 text-[15px] outline-none focus:border-[#8B1A1A]"
    />
  </label>
);

const CommitteeAdmin = () => {
  const { members, dirty, add, addMany, update, remove, clear, save, discard } = useCommitteeMembers();
  const [editing, setEditing] = useState<{ id: string | null; draft: Draft } | null>(null);
  const [notice, setNotice] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const groups = useMemo(() => buildCommiteeGroups(members), [members]);

  const openAdd = () => setEditing({ id: null, draft: emptyDraft });
  const openEdit = (m: CommitteeMember) =>
    setEditing({ id: m.id, draft: { nameZh: m.nameZh, nameEn: m.nameEn, position: m.position, group: m.group } });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const { id, draft } = editing;
    if (id) update(id, draft);
    else add(draft);
    setEditing(null);
  };

  const onExcel = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const parsed = parseRows((await readSheet(file)) as unknown[][]);
      if (parsed.length === 0) {
        setNotice("没有读到任何名单,请确认第一个工作表里有数据。");
        return;
      }
      addMany(parsed);
      setNotice(`已从 ${file.name} 导入 ${parsed.length} 位成员。`);
    } catch {
      setNotice("读取失败,请使用 .xlsx 文件。");
    }
  };

  const set = (k: keyof Draft) => (v: string) => setEditing((s) => (s ? { ...s, draft: { ...s.draft, [k]: v } } : s));

  return (
    <div className="min-h-screen bg-[#f6f2ea] px-6 pt-8 pb-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-[#2b2b2b]">理事会管理</h1>
            <p className="text-sm text-[#8a7a63]">Committee Admin · 新增、修改名单,右边即时预览</p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={openAdd}
              className="rounded-lg px-5 py-2.5 text-[15px] font-semibold text-white cursor-pointer"
              style={{ background: RED }}
            >
              + Add manually
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="rounded-lg px-5 py-2.5 text-[15px] font-semibold cursor-pointer bg-white"
              style={{ border: `1.5px solid ${RED}`, color: RED }}
            >
              Excel
            </button>
            <input ref={fileRef} type="file" accept=".xlsx" hidden onChange={onExcel} />
          </div>
        </div>

        {notice && (
          <div className="mb-4 flex items-center justify-between rounded-lg bg-white px-4 py-2.5 text-sm text-[#2b2b2b] border border-[#d8d0c0]">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice("")} className="text-[#8a7a63] cursor-pointer">
              ✕
            </button>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-start">
          {/* Current roster */}
          <section className="rounded-2xl bg-white p-5 shadow-sm border border-[#e6dfd0]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-[#2b2b2b]">
                目前名单 <span className="text-sm font-normal text-[#8a7a63]">Current · {members.length}</span>
              </h2>
              {members.length > 0 && (
                <button
                  type="button"
                  onClick={() => window.confirm("确定清空全部名单?") && clear()}
                  className="text-sm text-[#8a7a63] hover:text-[#8B1A1A] cursor-pointer"
                >
                  清空
                </button>
              )}
            </div>

            {members.length === 0 ? (
              <p className="py-16 text-center text-sm text-[#a49a86]">
                还没有成员。点右上角 Add manually 逐个新增,或用 Excel 一次导入。
                <br />
                Excel 列顺序:华文名字 / 英文名字 / 职位 / 所属组
              </p>
            ) : (
              <ul className="divide-y divide-[#eee7d8]">
                {members.map((m) => (
                  <li key={m.id} className="flex items-center gap-3 py-3">
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-[#2b2b2b] truncate">
                        {m.nameZh || "—"}{" "}
                        <span className="font-normal text-sm text-[#8a7a63]">{m.nameEn}</span>
                      </div>
                      <div className="text-sm text-[#8a7a63] truncate">
                        {m.position || "未填职位"} · {m.group || "未分组"}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openEdit(m)}
                      className="rounded-md px-3 py-1 text-sm cursor-pointer border border-[#d8d0c0] hover:border-[#8B1A1A]"
                    >
                      编辑
                    </button>
                    <button
                      type="button"
                      onClick={() => window.confirm(`删除 ${m.nameZh || m.nameEn}?`) && remove(m.id)}
                      className="rounded-md px-3 py-1 text-sm cursor-pointer border border-[#d8d0c0] text-[#8B1A1A] hover:border-[#8B1A1A]"
                    >
                      删除
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Preview */}
          <section className="rounded-2xl bg-white shadow-sm border border-[#e6dfd0] overflow-hidden lg:sticky lg:top-4">
            <div className="px-5 py-3 border-b border-[#eee7d8] text-lg font-semibold text-[#2b2b2b]">
              预览 <span className="text-sm font-normal text-[#8a7a63]">Preview</span>
            </div>
            <div className="max-h-[calc(100vh-9rem)] overflow-y-auto">
              {members.length === 0 ? (
                <p className="py-24 text-center text-sm text-[#a49a86]">新增成员后这里会显示理事会页面的样子</p>
              ) : (
                <div style={{ zoom: 0.4 }}>
                  <CommiteeSection
                    groups={groups}
                    bg="/footer_bg.webp"
                    title="理事会"
                    engTitle="Committee"
                    desc="亚太科技大学华文学会理事会成员"
                  />
                </div>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Save bar: nothing is stored until Save is pressed */}
      <div className="fixed bottom-0 inset-x-0 z-50 border-t border-[#d8d0c0] bg-white/95 backdrop-blur px-6 py-3">
        <div className="mx-auto max-w-[1500px] flex items-center justify-between gap-4">
          <span className="text-sm" style={{ color: dirty ? RED : "#8a7a63" }}>
            {dirty ? "● 有未保存的更改,按 Save 才会储存" : "✓ 已储存"}
          </span>
          <div className="flex gap-3">
            <button
              type="button"
              disabled={!dirty}
              onClick={() => {
                discard();
                setNotice("");
              }}
              className="rounded-lg px-5 py-2.5 text-[15px] cursor-pointer border border-[#d8d0c0] bg-white disabled:opacity-40 disabled:cursor-not-allowed"
            >
              放弃更改
            </button>
            <button
              type="button"
              disabled={!dirty}
              onClick={() => {
                save();
                setNotice("已储存。");
              }}
              className="rounded-lg px-8 py-2.5 text-[15px] font-semibold text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: RED }}
            >
              Save
            </button>
          </div>
        </div>
      </div>

      {editing && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={submit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-[#f6f2ea] p-6 shadow-xl space-y-4"
          >
            <h3 className="text-lg font-bold text-[#2b2b2b]">{editing.id ? "编辑成员" : "新增成员"}</h3>
            <Field label="华文名字" value={editing.draft.nameZh} onChange={set("nameZh")} placeholder="例:丘俊杰" required />
            <Field label="英文名字" value={editing.draft.nameEn} onChange={set("nameEn")} placeholder="e.g. Khoo Jun Jie" />
            <Field label="职位" value={editing.draft.position} onChange={set("position")} placeholder="选择或输入职位" list="committee-positions" required />
            <datalist id="committee-positions">{POSITION_PRESETS.map(p=><option key={p} value={p}/>)}</datalist>
            <Field label="所属组" value={editing.draft.group} onChange={set("group")} placeholder="选择或直接输入" list="committee-groups" />
            <datalist id="committee-groups">
              {GROUP_PRESETS.map((g) => (
                <option key={g} value={g} />
              ))}
            </datalist>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg px-4 py-2 text-[15px] cursor-pointer border border-[#d8d0c0] bg-white"
              >
                取消
              </button>
              <button
                type="submit"
                disabled={!editing.draft.nameZh.trim() || !editing.draft.position.trim()}
                className="rounded-lg px-5 py-2 text-[15px] font-semibold text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: RED }}
              >
                保存
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default CommitteeAdmin;
